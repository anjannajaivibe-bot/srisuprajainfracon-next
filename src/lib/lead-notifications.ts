import "server-only";
import { supabaseAdmin as db } from "@/lib/supabase";
import { PRIMARY_ADMIN_EMAIL } from "@/lib/admin-auth";

// Run only after the durable transaction commits. A mail failure must never turn
// a saved lead into a failed submission. Never expose buyer contact data by email.
export async function drainLeadNotifications(leadId?: string) {
  if (process.env.VERCEL_ENV !== "production") return;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.NEWSLETTER_FROM_EMAIL;
  if (!key || !from) throw Error("Lead mail configuration missing");
  const now = new Date().toISOString();
  const table = "lead_notification_outbox";
  let query = db.from(table).select("event_id,state,attempt_count,next_attempt_at,created_at")
    .gte("created_at","2026-12-27T04:00:00Z") // Do not replay historical alerts.
    .in("state",["pending","claimed"]).lte("next_attempt_at",now)
    .order("created_at").limit(5);
  if (leadId) query = query.eq("lead_id",leadId);
  const batch = await query;
  if (batch.error) throw Error("Lead notification queue unavailable");
  await Promise.all(batch.data.map(async row=>{
    const n = row.attempt_count+1;
    const lease = new Date(Date.now()+120000).toISOString();
    const claim = await db.from(table).update({state:"claimed",attempt_count:n,next_attempt_at:lease})
      .eq("event_id",row.event_id).eq("state",row.state).eq("attempt_count",row.attempt_count)
      .lte("next_attempt_at",now).select("event_id");
    if (claim.error) throw Error("Unable to claim notification");
    if (!claim.data.length) return;
    let accepted = false;
    try {
      const received = new Date(row.created_at).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});
      const result = await fetch("https://api.resend.com/emails",{
        method:"POST",signal:AbortSignal.timeout(8000),
        headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json","Idempotency-Key":"lead-"+row.event_id},
        body:JSON.stringify({from,to:[PRIMARY_ADMIN_EMAIL],subject:"Sri Supraja Infracon website enquiry",
          text:"Enquiry received on "+received+" IST. Check the current follow-up status in Admin Leads. https://www.srisuprajainfracon.com/admin"})
      });
      accepted = result.ok && Boolean((await result.json()).id);
    } catch { /* Keep transient failures retryable. */ }
    const complete = await db.from(table).update({
      state:accepted?"delivered":n>=4?"failed":"pending",
      next_attempt_at:new Date(Date.now()+60000*5*n).toISOString()
    }).eq("event_id",row.event_id).eq("state","claimed").eq("attempt_count",n);
    if (complete.error || !accepted) throw Error("Check lead notifications in Admin Leads");
  }));
}
