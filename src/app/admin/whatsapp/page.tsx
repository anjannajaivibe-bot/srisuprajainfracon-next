import Link from "next/link";
import { notFound } from "next/navigation";
import { getLoggedInCrmUser } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase";
import ManualWhatsAppLeadForm from "./ManualWhatsAppLeadForm";

export const dynamic = "force-dynamic";

function dateInIndia(date: string) {
  return new Date(date).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const statusLabel: Record<string, string> = {
  created_lead: "New CRM lead",
  linked_existing: "Linked to existing lead",
  needs_review: "Review identity",
};

export default async function WhatsAppInboxPage() {
  const user = await getLoggedInCrmUser();
  if (!user?.isAdmin) notFound();

  const enabled =
    process.env.WHATSAPP_INBOUND_ENABLED === "true" &&
    Boolean(process.env.WHATSAPP_APP_SECRET) &&
    Boolean(process.env.WHATSAPP_VERIFY_TOKEN) &&
    Boolean(process.env.WHATSAPP_WABA_ID) &&
    Boolean(process.env.WHATSAPP_PHONE_NUMBER_ID);

  const { data, error } = await supabaseAdmin
    .from("whatsapp_inbound_messages")
    .select(
      "message_id,customer_wa_id,customer_name,message_type,message_text,created_at,handling_status,lead_id",
    )
    .order("created_at", { ascending: false })
    .limit(100);

  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const [buyerCountResult, partnerCountResult, clickResult] = await Promise.all([
    supabaseAdmin.from("click_events").select("id", { count: "exact", head: true })
      .eq("event_type", "whatsapp_click").eq("traffic_type", "human").neq("page_path", "/careers").gte("created_at", thirtyDaysAgo),
    supabaseAdmin.from("click_events").select("id", { count: "exact", head: true })
      .eq("event_type", "whatsapp_click").eq("traffic_type", "human").eq("page_path", "/careers").gte("created_at", thirtyDaysAgo),
    supabaseAdmin.from("click_events").select("created_at,page_path,utm_source,link_text")
      .eq("event_type", "whatsapp_click").eq("traffic_type", "human").gte("created_at", thirtyDaysAgo)
      .order("created_at", { ascending: false }).limit(30),
  ]);
  const recentClicks = clickResult.data || [];

  const messages = data || [];
  const needsReview = messages.filter((item) => item.handling_status === "needs_review").length;
  const linked = messages.filter((item) => item.lead_id !== null).length;

  return (
    <main className="min-h-screen bg-slate-50 px-3 py-4 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700">
              Sri Supraja Infracon / CRM
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl text-slate-950">
              Incoming WhatsApp Enquiries
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              Without Meta API access, this page tracks anonymous WhatsApp button clicks and allows
              staff to save confirmed customer conversations manually. Clicks are not leads.
            </p>
          </div>
          <Link
            href="/admin"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-amber-500"
          >
            Back to Leads
          </Link>
        </div>

        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={
                enabled
                  ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800"
                  : "rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900"
              }
            >
              {enabled ? "Webhook enabled" : "Webhook not connected"}
            </span>
            <span className="text-sm text-slate-600">
              {enabled
                ? "Server configuration is present. Confirm live messaging with an authorized test."
                : "Click-to-chat works without a Meta API plan, but confirmed conversations must be entered manually. Existing chats are untouched."}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <div className="min-w-0 rounded-lg bg-slate-50 p-3 sm:p-4">
              <p className="text-xs font-medium text-slate-500">Latest inbound messages</p>
              <p className="mt-1 text-2xl font-bold sm:text-3xl">{messages.length}</p>
              <p className="text-xs text-slate-500">Up to 100 displayed</p>
            </div>
            <div className="min-w-0 rounded-lg bg-slate-50 p-3 sm:p-4">
              <p className="text-xs font-medium text-slate-500">Linked to CRM leads</p>
              <p className="mt-1 text-2xl font-bold sm:text-3xl">{linked}</p>
            </div>
            <div className="min-w-0 rounded-lg bg-slate-50 p-3 sm:p-4">
              <p className="text-xs font-medium text-slate-500">Require identity review</p>
              <p className="mt-1 text-2xl font-bold sm:text-3xl">{needsReview}</p>
            </div>
          </div>
        </div>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold text-slate-950">Website WhatsApp click activity, last 30 days</h2>
          <p className="mt-2 text-sm text-slate-600">Anonymous click attempts, not verified customer messages or phone numbers. Careers is reported separately from plot-buyer pages.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
            <div className="min-w-0 rounded-lg bg-green-50 p-3 sm:p-4"><p className="text-sm font-semibold text-green-900">Buyer WhatsApp clicks</p><p className="mt-1 text-2xl font-bold sm:text-3xl">{buyerCountResult.count ?? 0}</p></div>
            <div className="min-w-0 rounded-lg bg-amber-50 p-3 sm:p-4"><p className="text-sm font-semibold text-amber-900">Channel Partner WhatsApp clicks</p><p className="mt-1 text-2xl font-bold sm:text-3xl">{partnerCountResult.count ?? 0}</p></div>
          </div>
          {(buyerCountResult.error || partnerCountResult.error || clickResult.error) && <p role="alert" className="mt-3 text-sm text-red-800">Click analytics could not be fully loaded. Check Website Clicks for details.</p>}
          {recentClicks.length > 0 && <div className="mt-4 overflow-x-auto"><table className="min-w-[580px] w-full text-left text-sm"><thead className="bg-slate-100"><tr><th className="p-3">Click time (IST)</th><th className="p-3">Page</th><th className="p-3">Campaign source</th></tr></thead><tbody>{recentClicks.map((item, index) => <tr key={index} className="border-t border-slate-100"><td className="p-3">{dateInIndia(item.created_at)}</td><td className="p-3">{item.page_path}</td><td className="p-3">{item.utm_source || "Direct / unknown"}</td></tr>)}</tbody></table></div>}
          <Link href="/admin/clicks" className="mt-3 inline-block font-semibold text-blue-700 underline">View all tracked clicks</Link>
        </section>

        <ManualWhatsAppLeadForm />

        <div className="mt-6">
        {error ? (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            WhatsApp messages could not be loaded. Contact the CRM administrator.
          </p>
        ) : messages.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-semibold">No incoming WhatsApp messages recorded yet.</p>
            <p className="mt-2 text-sm text-slate-600">
              Recorded website clicks are not customer messages. This page will populate only
              after an authorized WhatsApp Business webhook is connected and a message is received.
            </p>
            <Link className="mt-4 inline-block font-semibold text-blue-700 underline" href="/admin/clicks">
              Review website click analytics
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="min-w-[900px] w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">Received (IST)</th>
                  <th scope="col" className="px-4 py-3 font-bold">Contact</th>
                  <th scope="col" className="px-4 py-3 font-bold">Message</th>
                  <th scope="col" className="px-4 py-3 font-bold">CRM status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {messages.map((item) => (
                  <tr key={item.message_id}>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                      {dateInIndia(item.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold">{item.customer_name}</div>
                      <div className="text-xs text-slate-500">{item.customer_wa_id}</div>
                    </td>
                    <td className="max-w-md px-4 py-3">
                      <div className="line-clamp-3 break-words">{item.message_text || "Non-text message"}</div>
                      <div className="text-xs text-slate-500">{item.message_type}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">
                        {statusLabel[item.handling_status] || "Received"}
                      </span>
                      {item.lead_id && (
                        <div className="mt-1 text-xs text-slate-500">
                          Visible in the Leads portal
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        </div>
      </div>
    </main>
  );
}