"use client";
import {useEffect,useState} from "react";

const labels = {
  page_view:"Visits",form_view:"Form views",form_start:"Started",form_submit_attempt:"Attempted",
  form_submit_success:"Saved",form_submit_error:"Save errors",form_validation_error:"Invalid inputs",
  phone_click:"Call clicks",whatsapp_click:"WhatsApp clicks"
};
type Snapshot = {stalled:number;retryConfigured:boolean;sessions:Record<keyof typeof labels,number>};
export default function CaptureHealth(){
  const [data,setData]=useState<Snapshot|null>(null);
  const [error,setError]=useState(false);
  const [expanded,setExpanded]=useState(false);
  useEffect(()=>{
    const controller=new AbortController();
    async function refresh(){
      if (document.hidden) return;
      try{
        const res=await fetch("/api/admin/capture-health",{cache:"no-store",signal:controller.signal});
        if(!res.ok) throw Error();
        setData(await res.json());
        setError(false);
      }catch{if(!controller.signal.aborted)setError(true);}
    }
    void refresh();
    const interval=setInterval(refresh,300000);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{controller.abort();clearInterval(interval);document.removeEventListener("visibilitychange",refresh);};
  },[]);
  if(error) return <p role="alert">Lead monitoring unavailable. Check the enquiry and notification logs.</p>;
  if(!data)return null;
  const s=data.sessions;
  return <section className="mb-4 rounded-xl border bg-white p-3 xl:p-5 text-slate-900">
    <h2 className="hidden font-bold xl:block">Buyer activity over the last 7 days</h2>
    <button type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)} className="flex min-h-11 w-full items-center justify-between text-left text-sm font-bold xl:hidden">Buyer activity · last 7 days <span>{expanded ? "−" : "+"}</span></button>
    <div className={expanded ? "block" : "hidden xl:block"}>
    <p className="mb-3 text-sm">Distinct sessions per action. A click alone does not confirm contact.</p>
    <dl className="grid grid-cols-3 gap-3 lg:grid-cols-9">
      {Object.entries(labels).map(([key,label])=><div key={key}><dt className="text-xs">{label}</dt><dd className="text-lg font-bold">{s[key as keyof typeof labels]}</dd></div>)}
    </dl>
    </div>
    <div role="alert" className="text-sm font-semibold text-red-800">
      {data.stalled>0 && <p>{data.stalled} notification(s) unconfirmed for over five minutes. Check Admin Leads directly.</p>}
      {!data.retryConfigured && <p>Scheduled notification retries need configuration.</p>}
      {s.form_submit_error>0 && <p>Check failed enquiry attempts and API logs.</p>}
      {s.form_view>=20 && !s.form_start && <p>No form starts recorded. Check mobile interaction and tracking.</p>}
    </div>
  </section>;
}
