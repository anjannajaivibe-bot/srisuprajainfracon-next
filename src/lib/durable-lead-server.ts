import "server-only";
import { createHmac, randomUUID } from "node:crypto";

type ValidatedLead = Record<"name"|"phone"|"email"|"project"|"message"|"source"|"utm_source"|"utm_medium"|"utm_campaign"|"utm_content"|"utm_term"|"utm_campaign_id"|"gclid", string | null>;
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const unavailable = { ok: false, status: 503, message: "Unable to confirm the saved enquiry." } as const;

export function createDurableLeadEnvelope(lead: ValidatedLead, requestKey: string | undefined, secret: string | undefined, createKey = randomUUID) {
  if (!secret || !/^[0-9a-f]{64}$/i.test(secret)) return null;
  const safeLead: ValidatedLead = {
    name: lead.name, phone: lead.phone, email: lead.email, project: lead.project, message: lead.message, source: lead.source,
    utm_source: lead.utm_source, utm_medium: lead.utm_medium, utm_campaign: lead.utm_campaign, utm_content: lead.utm_content,
    utm_term: lead.utm_term, utm_campaign_id: lead.utm_campaign_id, gclid: lead.gclid,
  };
  const p_key = requestKey ?? createKey();
  if (!UUID.test(p_key)) return null;
  const p_fingerprint = createHmac("sha256", Buffer.from(secret, "hex"))
    .update("supraja-h01-v1:").update(JSON.stringify(safeLead)).digest("hex");
  return { p_key, p_fingerprint, p_lead: safeLead, p_activity: "Website enquiry received." };
}

export function classifyDurableLeadResult(value: unknown, hasError: boolean) {
  if (hasError || !value || typeof value !== "object") return unavailable;
  const row = value as { outcome?: unknown; saved_lead_id?: unknown; public_reference?: unknown };
  if (row.outcome === "conflict") return {ok:false,status:409,message:"This retry does not match the original enquiry."} as const;
  if (row.outcome === "gone") return {ok:false,status:410,message:"The saved enquiry is no longer available."} as const;
  if ((row.outcome !== "created" && row.outcome !== "replayed") ||
      typeof row.saved_lead_id !== "string" || !UUID.test(row.saved_lead_id) ||
      typeof row.public_reference !== "string" || !UUID.test(row.public_reference)) return unavailable;
  return {ok:true,body:{success:true,lead:{id:row.saved_lead_id},reference:row.public_reference}} as const;
}
