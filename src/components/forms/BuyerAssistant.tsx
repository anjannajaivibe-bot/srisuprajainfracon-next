"use client";
import { useRef, useState } from "react";
import ContactForm from "@/app/contact-us/ContactForm";
import { projects } from "@/data/projects";
import { topics, type Topic } from "@/lib/assistant-options";
import { projectLocationMaps } from "@/lib/admin-whatsapp";

export default function BuyerAssistant({bridge}:{bridge:boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [receipt,setReceipt] = useState<string|null>(null);
  const [project,setProject] = useState(bridge ? "Bridge County" : "Supraja IRIS");
  const [busy,setBusy] = useState(false);
  const [failed,setFailed] = useState(false);
  const [history,setHistory] = useState<{label:string;answer:string;url?:string}[]>([]);
  async function choose(topic:Topic) {
    const item = projects.find(p=>p.slug===(project==="Bridge County"?"bridge-county":"supraja-iris-resort-plots"));
    if (!item || busy) return;
    const url = topic==="location" ? projectLocationMaps[item.link] : topic==="plots" ? item.availabilityMapUrl : topic==="brochure" ? item.brochure : undefined;
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({topic,project,reference:receipt}),signal:AbortSignal.timeout(10000)});
      if (!res.ok || !(await res.json()).saved) throw Error();
      setHistory(h=>[{label:project+" · "+topics[topic][0],answer:topics[topic][1],url},...h].slice(0,12));
    } catch { setFailed(true); } finally { setBusy(false); }
  }
  return <>
    <button type="button" onClick={()=>dialog.current?.showModal()} className="min-h-12 rounded-full bg-[#0b1633] px-3 text-sm font-bold text-white shadow-lg">Chat</button>
    <dialog ref={dialog} aria-label="Supraja project assistant" className="fixed inset-0 m-auto max-h-[88dvh] w-[min(94vw,32rem)] overflow-y-auto rounded-3xl bg-white text-[#0b1633] shadow-xl backdrop:bg-black/50">
      <div className="sticky top-0 z-10 flex items-center justify-between bg-[#0b1633] px-5 py-3 text-white">
        <strong>Supraja project assistant</strong>
        <button type="button" className="min-h-11 px-2" onClick={()=>dialog.current?.close()}>Close</button>
      </div>
      {receipt===null ? <ContactForm compact formId="assistant-form" source="website-assistant" onSaved={setReceipt} eyebrow="Automated chat" title="Enter your details to start" buttonLabel="Start Chat"/> :
      <section className="grid gap-3 p-5">
        {!receipt ? <p>Your enquiry is saved. Please call <a href="tel:+919052996161">90529 96161</a> for assistance.</p> : <>
          <label>Choose a project
            <select className="mt-2 block w-full rounded-xl border p-3" disabled={busy} value={project} onChange={e=>setProject(e.target.value)}>
              <option>Supraja IRIS</option><option>Bridge County</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(topics) as Topic[]).map(key=><button type="button" key={key} disabled={busy} onClick={()=>choose(key)} className="min-h-12 rounded-xl border border-[#c9a227] p-2 text-sm font-semibold hover:bg-amber-50">{topics[key][0]}</button>)}
          </div>
          <div aria-live="polite">
            {busy && <p>Saving your request…</p>}
            {failed && <p role="alert">Your enquiry is saved, but this choice could not be recorded. Try again or <a className="underline" href="tel:+919052996161">call us</a>.</p>}
            {history.map((h,i)=><div key={i} className="mt-2 rounded-xl bg-stone-100 p-3"><strong className="block text-sm">{h.label}</strong>{h.url?<a className="underline" href={h.url} target="_blank" rel="noreferrer">{h.answer}</a>:h.answer}</div>)}
          </div>
        </>}
      </section>}
    </dialog>
  </>;
}
