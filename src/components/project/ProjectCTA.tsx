import { BUYER_WHATSAPP_URL } from "@/lib/whatsapp-links";
import type { Project } from "@/data/projects";
import Link from "next/link";

type Props = {
  project: Project;
};

const PHONE_NUMBER = "919052996161";
const WHATSAPP_URL = BUYER_WHATSAPP_URL;

const ctaCopy: Record<
  string,
  {
    eyebrow: string;
    title: string;
    text: string;
    whatsappText: string;
  }
> = {
  "supraja-iris": {
    eyebrow: "Discover Supraja IRIS",
    title: "Find Your Plot at Supraja IRIS",
    text:
      "Explore available resort plots, experience the development progress and discover the location advantages of the RRR & NIMZ growth corridor. Book your site visit with our team.",
    whatsappText: "Enquire About Supraja IRIS",
  },

  "supraja-iris-resort-plots": {
    eyebrow: "Discover Supraja IRIS",
    title: "Find Your Plot at Supraja IRIS",
    text:
      "Explore available resort plots, experience the development progress and discover the location advantages of the RRR & NIMZ growth corridor. Book your site visit with our team.",
    whatsappText: "Enquire About Supraja IRIS",
  },

  "bridge-county": {
    eyebrow: "0% Interest Easy EMI",
    title: "Take the Next Step Towards Plot Ownership",
    text:
      "Speak with our project advisors for current plot availability, the 0% Easy EMI offer, complete payment-plan details and site visit assistance. We will explain the applicable terms directly based on your preferred plot.",
    whatsappText: "Get EMI Details",
  },

  "sindhu-sarovar": {
    eyebrow: "Find Your Ideal Plot",
    title: "Explore Supraja Sindhu Sarovar in Person",
    text:
      "Understand location advantages, layout planning, infrastructure features, and current plot availability through a guided site visit.",
    whatsappText: "Discuss Sindhu Sarovar",
  },

  "subhash-meadows": {
    eyebrow: "Plan Your Visit",
    title: "Explore Subhash Meadows in Person",
    text:
      "Understand the project's connectivity to ORR, IIT Hyderabad, ICRISAT, and key growth corridors with clear plot and infrastructure details.",
    whatsappText: "Discuss Subhash Meadows",
  },
};

const fallbackCopy = {
  eyebrow: "Project Enquiry",
  title: "Request Current Project Details",
  text:
    "Connect with Supraja Management for availability, documentation, location details, project context, and site visit planning.",
  whatsappText: "Discuss Project Details",
};

const projectGuides: Record<string, { title: string; href: string }[]> = {
  "supraja-iris": [
    { title: "Kamkole Investment Guide", href: "/blog/kamkole-real-estate-investment-hotspot" },
    { title: "Understanding DTCP Approval", href: "/blog/what-is-dtcp-approval-in-hyderabad" },
  ],
  "supraja-iris-resort-plots": [
    { title: "Kamkole Investment Guide", href: "/blog/kamkole-real-estate-investment-hotspot" },
    { title: "Understanding DTCP Approval", href: "/blog/what-is-dtcp-approval-in-hyderabad" },
  ],
  "bridge-county": [
    { title: "Plot Buying Checklist", href: "/blog/plot-buying-checklist" },
    { title: "HMDA vs DTCP vs RERA", href: "/blog/hmda-vs-dtcp-vs-rera" },
  ],
  "sindhu-sarovar": [
    { title: "Documents Before Buying a Plot", href: "/blog/documents-required-before-buying-a-plot-in-telangana" },
    { title: "Verify Land Ownership", href: "/blog/how-to-verify-land-ownership-before-buying-a-plot" },
  ],
  "subhash-meadows": [
    { title: "Plots Near ORR Hyderabad", href: "/blog/plots-near-orr-hyderabad" },
    { title: "Plot Orientation Planning", href: "/blog/plot-orientation-practical-planning-every-direction" },
  ],
};

const ProjectCTA = ({ project }: Props) => {
  const copy = ctaCopy[project.slug] ?? fallbackCopy;
  const guides = projectGuides[project.slug] ?? [];

  return (
    <section className="bg-gradient-to-r from-[#071525] to-[#132D49] px-6 py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-8 text-left lg:grid-cols-2 lg:gap-16">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-amber-400">
          {copy.eyebrow}
        </p>

        <h2 className="mb-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
          {copy.title}
        </h2>

        <p className="mb-8 max-w-xl text-base leading-8 text-slate-300">
          {copy.text}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
          <a
            href={`tel:+${PHONE_NUMBER}`}
            className="rounded-full bg-amber-400 px-8 py-4 text-slate-950 transition hover:bg-white"
          >
            Call Now
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-amber-400 px-8 py-4 text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
          >
            {copy.whatsappText}
          </a>
        </div>

        {guides.length > 0 && (
          <nav
            aria-label={`Helpful guides for ${project.title}`}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm"
          >
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="font-semibold text-amber-300 underline decoration-amber-300/50 underline-offset-4 hover:text-white"
              >
                {guide.title}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
};

export default ProjectCTA;
