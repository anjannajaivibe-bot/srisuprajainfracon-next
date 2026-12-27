import { getLoggedInCrmUser } from "@/lib/admin-auth";
import { supabaseAdmin as db } from "@/lib/supabase";

export async function GET() {
  if (!(await getLoggedInCrmUser())?.isAdmin) return new Response(null,{status:403});
  const since = new Date(Date.now()-7*86400000).toISOString();
  const groups = ["page_view","form_view","form_start","form_submit_attempt","form_submit_success",
    "form_submit_error","form_validation_error","phone_click","whatsapp_click"];
  const sets = new Map(groups.map(key=>[key,new Set<string>()]));
  const unavailable = () => new Response(null,{status:503});
  const queue = await db.from("lead_notification_outbox").select("event_id",{head:true,count:"exact"})
    .gte("created_at","2026-12-27T04:00:00Z")
    .neq("state","delivered").lt("created_at",new Date(Date.now()-300000).toISOString());
  if (queue.error) return unavailable();
  for (let start=0;start<50000;start+=1000) {
    const page = await db.from("click_events").select("event_type,session_id")
      .gte("created_at",since).eq("traffic_type","human").in("event_type",groups)
      .not("page_path","like","/admin%").not("page_path","like","/careers%")
      .not("page_path","like","/channel-partner%").order("created_at").order("id").range(start,start+999);
    if (page.error) return unavailable();
    for (const event of page.data) sets.get(event.event_type)?.add(event.session_id);
    if (page.data.length<1000) return Response.json({
      stalled:queue.count, retryConfigured:Boolean(process.env.CRON_SECRET),
      sessions:Object.fromEntries(groups.map(k=>[k,sets.get(k)!.size]))
    },{headers:{"Cache-Control":"private, no-store"}});
  }
  return unavailable();
}
