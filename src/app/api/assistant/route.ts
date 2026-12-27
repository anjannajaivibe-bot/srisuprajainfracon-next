import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { topics } from "@/lib/assistant-options";
import { supabaseAdmin as db } from "@/lib/supabase";

const input = z.object({
  reference: z.uuid(), project: z.enum(["Supraja IRIS","Bridge County"]),
  topic: z.enum(Object.keys(topics) as [keyof typeof topics, ...(keyof typeof topics)[]]),
}).strict();

export async function POST(req: NextRequest) {
  const reject = (status: number) => NextResponse.json({saved:false},{status});
  if (!req.headers.get("origin") || URL.parse(req.headers.get("origin")!)?.host !== req.nextUrl.host ||
      !req.headers.get("content-type")?.startsWith("application/json")) return reject(403);
  if (Number(req.headers.get("content-length")) > 1024) return reject(413);
  const parsed = input.safeParse(await req.json().catch(()=>null));
  if (!parsed.success) return reject(400);
  const {reference,project,topic} = parsed.data;
  // Only a recent random receipt can append fixed choices. Never accept a lead ID or free text.
  const {data,error} = await db.from("lead_submission_receipts")
    .select("lead_id,leads!inner(source)").eq("public_reference",reference)
    .eq("leads.source","website-assistant")
    .gte("created_at",new Date(Date.now()-1800000).toISOString()).maybeSingle();
  if (error || !data) return reject(error ? 503 : 403);
  const activity = ["Assistant",project,...topics[topic]].join(" | ");
  const existing = await db.from("lead_activities").select("lead_id")
    .eq("lead_id",data.lead_id).eq("activity",activity).limit(1);
  if (existing.error) return reject(503);
  if (!existing.data.length) {
    const result = await db.from("lead_activities").insert({lead_id:data.lead_id,activity});
    if (result.error) return reject(503);
  }
  return NextResponse.json({saved:true});
}
