import Link from "next/link";
import SmartImage from "@/components/shared/SmartImage";
import { projects } from "@/data/projects";

const phases = [
  { name: "Phase 1", area: "70", plots: "605" },
  { name: "Phase 2", area: "10.28", plots: "144" },
  { name: "Phase 3", area: "12.18", plots: "141" },
];

export function IrisPhaseBreakdown() {
  return (
    <section aria-labelledby="iris-phase-heading" className="bg-[#FAF9F6] px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#987737]">Development by phase</p>
        <h2 id="iris-phase-heading" className="mt-4 font-display text-3xl font-semibold text-[#10233A] md:text-5xl">Supraja IRIS Resort</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {phases.map((phase) => (
            <article key={phase.name} className="border border-[#E5DED2] bg-white p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#987737]">{phase.name}</h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div><p className="font-display text-3xl font-semibold text-[#10233A]">{phase.area}</p><p className="mt-1 text-sm text-[#475569]">Acres</p></div>
                <div><p className="font-display text-3xl font-semibold text-[#10233A]">{phase.plots}</p><p className="mt-1 text-sm text-[#475569]">Plots</p></div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-[#475569]">Phase-wise figures supplied by the developer. Current availability and applicable phase-specific approvals are separate from the overall master-plan vision.</p>
        <Link href="/project-verification" className="mt-3 inline-block text-sm font-semibold text-[#725700] underline underline-offset-4">View phase-specific project records</Link>
      </div>
    </section>
  );
}

const attractions = [
  ["Lemon Tree Resort", "Under construction"],
  ["Water Villas", "Under construction"],
  ["Destination Wedding & Convention Centre", "Planned"],
  ["Water Theme Park", "Planned"],
  ["Amusement Park", "Planned"],
  ["Go-Karting", "Planned"],
];

export function IrisBridgeConnection({ from }: { from: "iris" | "bridge" }) {
  const isIris = from === "iris";
  const target = projects.find((project) => project.slug === (isIris ? "bridge-county" : "supraja-iris-resort-plots"));
  if (!target) return null;
  return (
    <section aria-labelledby="related-development-heading" className="bg-[#10233A] px-5 py-16 text-white sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <SmartImage src={target.image} alt={target.imageAlt} wrapperClassName="aspect-[4/3] rounded-lg" sizes="(max-width: 1023px) 100vw, 50vw" />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C078]">{isIris ? "A plotted enclave within Supraja IRIS" : "Part of the Supraja IRIS Mega Project"}</p>
          <h2 id="related-development-heading" className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">{isIris ? "Supraja Bridge County" : "Discover Supraja IRIS Resort"}</h2>
          {isIris ? (
            <>
              <p className="mt-5 text-base leading-7 text-slate-200">Own your plot in a 15-acre enclave with 211 plots within the NH-65-abutting Supraja IRIS development, adjacent to Woxsen University.</p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/20 py-5">
                <div><p className="font-display text-3xl font-semibold text-[#E5C078]">0%*</p><p className="mt-1 text-sm">Interest Easy EMI</p></div>
                <div><p className="font-display text-3xl font-semibold text-[#E5C078]">₹25,000*</p><p className="mt-1 text-sm">Monthly EMI from</p></div>
              </div>
              <p className="mt-4 text-xs leading-6 text-slate-200">*36-month plan with upfront and periodic additional payments. Eligibility and written terms apply. Offer applies to Bridge County only.</p>
            </>
          ) : (
            <>
              <p className="mt-5 text-base leading-7 text-slate-200">Bridge County is a dedicated enclave within Supraja IRIS, adjacent to Woxsen University. The wider master project abuts NH-65 (Mumbai Highway) and brings together a resort, hospitality and recreation vision.</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {attractions.map(([name, status]) => <li key={name} className="border-l border-[#E5C078] pl-3"><p className="font-semibold">{name}</p><p className="mt-1 text-xs text-slate-300">{status}</p></li>)}
              </ul>
              <p className="mt-5 text-xs leading-6 text-slate-200">These facilities belong to the wider development vision. Access and membership are subject to applicable terms.</p>
            </>
          )}
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href={target.link} data-track-label={isIris ? "IRIS to Bridge County" : "Bridge County to IRIS"} className="inline-flex min-h-12 items-center justify-center bg-[#E5C078] px-6 py-3 text-sm font-bold text-[#10233A] transition hover:bg-white">{isIris ? "Explore Bridge County & EMI Plan" : "Explore Supraja IRIS Resort"}</Link>
            {!isIris && <Link href={target.link + "#supraja-iris-amenities"} className="inline-flex min-h-12 items-center border border-[#E5C078] px-5 py-3 text-sm font-semibold text-white">Explore All Amenities</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
