"use client";

import Link from "next/link";
import CTASection from "@/components/home/CTASection";

const projects = [
  {
    name: "Supraja IRIS",
    href: "/projects/supraja-iris-resort-plots",
    location: "Kamkole, near Sadashivapet",
    approval: "DTCP/RERA documents: verify current phase status",
    description:
      "A resort-inspired plotted development adjacent to Woxsen University and abutting NH-65 (Mumbai Highway), with project-specific approval details published on the project page.",
  },
  {
    name: "Bridge County",
    href: "/projects/bridge-county",
    location: "Kamkole",
    approval: "DTCP & RERA records available",
    description:
      "A 15-acre plotted enclave within Supraja IRIS at Kamkole, adjacent to Woxsen University. Easy EMI starts from ₹25,000 per month; upfront and periodic additional payments and terms apply.",
  },
  {
    name: "Sindhu Sarovar",
    href: "/projects/sindhu-sarovar",
    location: "Mominpet",
    approval: "DTCP/RERA documents: verify current phase status",
    description:
      "A gated plotted development at Mominpet with phase-specific approval information, planned infrastructure and project documentation.",
  },
  {
    name: "Subhash Meadows",
    href: "/projects/subhash-meadows",
    location: "Indrakaran",
    approval: "Approval documents to verify",
    description:
      "A value-oriented plotted development with connectivity toward Sangareddy, IIT Hyderabad, BHEL and the western Hyderabad growth belt.",
  },
];

export default function OpenPlotsResortsClient() {
  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      <section className="relative overflow-hidden bg-[#081225] px-6 pb-24 pt-32 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,162,39,0.18),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#E8D7A5]">
            Project-Wise Approval Information
          </p>
          <h1 className="max-w-5xl text-4xl font-extrabold leading-[1.03] md:text-6xl">
            Open Plots in Hyderabad for Sale
          </h1>
          <p className="mt-7 max-w-4xl text-lg leading-relaxed text-slate-200">
            Explore open plots in Hyderabad growth corridors from Sri Supraja
            Infracon, a real estate developer with plotted projects across
            Kamkole, near Sadashivapet, Mominpet and Indrakaran. Compare current
            projects, locations and applicable DTCP and RERA details before
            planning a site visit.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#current-projects"
              className="rounded-full bg-[#C9A227] px-7 py-4 text-sm font-bold text-[#081225] transition hover:bg-white"
            >
              View Current Projects
            </Link>
            <Link
              href="/contact-us"
              className="rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-[#081225]"
            >
              Schedule Site Visit
            </Link>
          </div>
        </div>
      </section>

      <section id="current-projects" className="scroll-mt-24 bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#9A7820]">
              Current plotted developments
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#111827] md:text-5xl">
              Compare Open Plot Projects in Hyderabad Growth Corridors
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-[#4B5563]">
              <p>
                Buyers looking for open plots in Hyderabad often compare projects
                by approval status, location, connectivity, plot configuration and
                on-ground development. The projects below serve different buyer
                requirements across the western Hyderabad growth belt.
              </p>
              <p>
                Supraja IRIS is positioned at Kamkole near Sadashivapet, adjacent to Woxsen University and abutting NH-65 (Mumbai Highway). Bridge County is an enclave within this highway-abutting mega project, adjacent to Woxsen University. Sindhu Sarovar is at Mominpet,
                while Subhash Meadows is at Indrakaran with connectivity toward
                Sangareddy and IIT Hyderabad.
              </p>
              <p>
                Sri Supraja Infracon publishes available project-specific approval numbers, phase information and location details on individual project pages. Some records require updated government verification. Buyers can review these details before visiting the site or
                making a purchase decision.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="rounded-[28px] border border-[#EFE7D3] bg-[#F8F6F1] p-7 transition hover:border-[#C9A227] hover:shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7820]">
                  {project.location}
                </p>
                <h3 className="mt-3 text-2xl font-extrabold text-[#111827]">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#375145]">
                  {project.approval}
                </p>
                <p className="mt-4 leading-7 text-[#5D665F]">
                  {project.description}
                </p>
                <p className="mt-5 font-bold text-[#0B1633]">
                  View project details →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="kamkole-sadashivapet" className="scroll-mt-24 bg-[#F8F6F1] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-extrabold text-[#111827] md:text-4xl">
            Open plots near Sadashivapet and Kamkole on the NH-65 corridor
          </h2>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-[#5D665F]">
            Supraja IRIS and Bridge County are two distinct plotted options at Kamkole, adjacent to Woxsen University.
            Supraja IRIS abuts the Mumbai Highway (NH-65) in the RRR &amp; NIMZ growth corridor; Bridge County is an enclave within the wider project.
            Compare the location, development status and payment schedule for the actual plot before shortlisting.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-[#EFE7D3] bg-white p-7">
              <h3 className="text-2xl font-extrabold text-[#111827]">Resort-inspired plots near Hyderabad</h3>
              <p className="mt-3 leading-7 text-[#5D665F]">At Supraja IRIS, the Lemon Tree Resort and Water Villas are under construction. The Water Theme Park, Amusement Park, Go-Karting and Destination Wedding &amp; Convention Centre are planned, not operational.</p>
              <Link href="/projects/supraja-iris-resort-plots" data-track-label="Kamkole comparison: IRIS project" className="mt-5 inline-block font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Explore Supraja IRIS resort plots</Link>
              <Link href="/projects/supraja-iris-resort-plots#construction-progress" className="mt-3 block font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">View dated construction progress</Link>
            </div>
            <div className="rounded-3xl border border-[#EFE7D3] bg-white p-7">
              <h3 className="text-2xl font-extrabold text-[#111827]">Open plots on EMI near Sadashivapet</h3>
              <p className="mt-3 leading-7 text-[#5D665F]">Bridge County offers a 36-month, 0% interest Easy EMI plan starting from ₹25,000 per month. Upfront and periodic additional payments, eligibility and applicable charges also form part of the schedule. Ask for the complete written terms.</p>
              <Link href="/projects/bridge-county" data-track-label="Kamkole comparison: Bridge County EMI" className="mt-5 inline-block font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Explore Bridge County EMI details</Link>
              <Link href="/blog/open-plots-on-emi-in-hyderabad" className="mt-3 block font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Read the plot payment guide</Link>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/blog/kamkole-real-estate-investment-hotspot" className="font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Kamkole and NH-65 location guide</Link>
            <Link href="/blog/open-plots-near-sadashivapet-under-30-lakhs" className="font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Sadashivapet plot budget guide</Link>
            <Link href="/project-verification" className="font-bold text-[#0B1633] underline decoration-[#C9A227] underline-offset-4">Check project approval records</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F6F1] px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-extrabold text-[#111827] md:text-4xl">
            What Buyers Should Verify Before Choosing Open Plots in Hyderabad
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-[#5D665F]">
            A strong plot comparison goes beyond advertised price. Verify the
            applicable project approvals, the actual location and access road,
            development completed on the ground, and whether future facilities
            are completed, under construction or planned.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["Approvals and registration", "Match the project name, phase, approval number and survey details with the applicable official records."],
              ["Access and location", "Check the actual approach road, driving route and surrounding development instead of relying only on straight-line distance."],
              ["On-ground development", "Inspect roads, drainage, utilities, plot demarcation and other completed works during the site visit."],
              ["Future development claims", "Separate completed infrastructure from facilities that are under construction or planned."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-white p-6 shadow-sm">
                <h3 className="text-xl font-extrabold text-[#111827]">{title}</h3>
                <p className="mt-3 leading-7 text-[#5D665F]">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/blog/what-is-dtcp-approval-in-hyderabad"
              className="font-bold text-[#0B1633] underline decoration-[#C9A227] decoration-2 underline-offset-4"
            >
              Understand DTCP approval
            </Link>
            <Link
              href="/blog/rera-approved-plots-hyderabad-guide"
              className="font-bold text-[#0B1633] underline decoration-[#C9A227] decoration-2 underline-offset-4"
            >
              Read the RERA verification guide
            </Link>
            <Link
              href="/blog/how-to-verify-land-ownership-before-buying-a-plot"
              className="font-bold text-[#0B1633] underline decoration-[#C9A227] decoration-2 underline-offset-4"
            >
              Review land ownership checks
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
