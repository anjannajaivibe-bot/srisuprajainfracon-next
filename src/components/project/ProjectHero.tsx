"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Building2,
  Download,
  Eye,
  GraduationCap,
  Landmark,
  MapPinned,
  Ruler,
  Route,
} from "lucide-react";
import SmartImage from "@/components/shared/SmartImage";
import { getProjectSeo } from "@/data/projectSeo";
import { enquiryContactHref } from "@/lib/enquiry-context";

type ProjectHeroProps = {
  project: any;
};

const heroCopy: Record<
  string,
  {
    badge: string;
    h1: string;
    subtitle: string;
    firstParagraph: string;
    description: string;
    tags: string[];
    imageAlt: string;
  }
> = {
  "supraja-iris-resort-plots": {
    badge: "SUPRAJA IRIS • KAMKOLE",
    h1: "Supraja IRIS Resort Plots at Kamkole",
    subtitle:
      "A resort-inspired master development, adjacent to Woxsen University and abutting NH-65 (Mumbai Highway), with Lemon Tree Resort and Water Villas under construction.",
    firstParagraph:
      "Supraja IRIS is a large plotted development at Kamkole with documented phase-specific approval references and resort facilities at different stages of development.",
    description:
      "Own a plot in a resort-inspired destination with Lemon Tree Resort and Water Villas under construction, and a Destination Wedding & Convention Centre, Water Theme Park, Amusement Park and Go-Karting planned.",
    tags: [
      "DTCP Layout Record", 
      "TG RERA Record", 
      "Plots from 165 Sq. Yards",
      "Abutting NH-65 (Mumbai Highway)",
    ],
    imageAlt:
      "Supraja IRIS resort-inspired plotted development at Kamkole adjacent to Woxsen University",
  },
  "supraja-iris": {
    badge: "SUPRAJA IRIS • KAMKOLE",
    h1: "Supraja IRIS Resort Plots at Kamkole",
    subtitle:
      "A resort-inspired master development, adjacent to Woxsen University and abutting NH-65 (Mumbai Highway), with Lemon Tree Resort and Water Villas under construction.",
    firstParagraph:
      "Supraja IRIS is a large plotted development at Kamkole with documented phase-specific approval references and resort facilities at different stages of development.",
    description:
      "Own a plot in a resort-inspired destination with Lemon Tree Resort and Water Villas under construction, and a Destination Wedding & Convention Centre, Water Theme Park, Amusement Park and Go-Karting planned.",
    tags: [
      "DTCP Layout Record", 
      "TG RERA Record", 
      "Plots from 165 Sq. Yards",
      "Abutting NH-65 (Mumbai Highway)",
    ],
    imageAlt:
      "Supraja IRIS resort-inspired plotted development at Kamkole adjacent to Woxsen University",
  },
  "bridge-county": {
    badge: "BRIDGE COUNTY • KAMKOLE",
    h1: "Bridge County Open Plots at Kamkole",
    subtitle:
      "15-acre plotted enclave within the NH-65-abutting Supraja IRIS mega project, adjacent to Woxsen University.",
    firstParagraph:
      "Bridge County is a 15-acre plotted enclave within the larger Supraja IRIS development at Kamkole.",
    description:
      "The layout includes 211 plots, 50 and 33 ft roads, underground utility planning within the NH-65-abutting Supraja IRIS mega project, adjacent to Woxsen University.",
    tags: [
      "0% Interest Easy EMI*", 
      "From ₹25,000/Month*", 
      "36-Month Payment Plan*",
      "15 Acre Enclave",
      "211 Plots",
      "Adjacent to Woxsen University",
      "50 & 33 Ft Roads",
      "Underground Infrastructure",
    ],
    imageAlt:
      "Bridge County plotted development within Supraja IRIS at Kamkole",
  },
  "sindhu-sarovar": {
    badge: "SINDHU SAROVAR • MOMINPET",
    h1: "Sindhu Sarovar Open Plots at Mominpet",
    subtitle:
      "Plots from 150 to 569 sq. yards with 100 ft road access, blacktop roads and gated community planning.",
    firstParagraph:
      "Sindhu Sarovar is a plotted development at Mominpet with documented DTCP and RERA project records.",
    description:
      "Choose from a range of plot sizes in a layout designed with wide roads, electricity and drainage infrastructure, landscaped areas and gated access.",
    tags: [
      "150-569 Sq. Yard Plots",
      "100 Ft Road Access",
      "Gated Layout",
      "Blacktop Roads",
      "Parks & Open Spaces",
      "Mominpet Location",
    ],
    imageAlt:
      "Sindhu Sarovar open plots at Mominpet with wide roads and gated community planning",
  },
  "subhash-meadows": {
    badge: "SUBHASH MEADOWS • INDRAKARAN",
    h1: "Affordable Open Plots at Indrakaran Near ORR",
    subtitle:
      "Planned blacktop roads, drainage, parks and access toward IIT Hyderabad, ICRISAT and BHEL.",
    firstParagraph:
      "Subhash Meadows is an affordable plotted development at Indrakaran with planned community infrastructure.",
    description:
      "The project has road access toward ORR, IIT Hyderabad, ICRISAT, BHEL and Sangareddy, with blacktop roads, drainage, lighting and park provisions.",
    tags: [
      "Residential Open Plots",
      "5 Min to ORR",
      "15 Min to IIT Hyderabad",
      "40, 33 & 30 Ft Roads",
      "Underground Drainage",
      "Parks & Avenue Plantation",
    ],
    imageAlt:
      "Subhash Meadows affordable open plots at Indrakaran near ORR and IIT Hyderabad",
  },
};

const fallbackHero = {
  badge: "SRI SUPRAJA INFRACON PROJECT",
  h1: "Plotted Development by Sri Supraja Infracon",
  subtitle:
    "Review the project location, approvals, infrastructure and current availability before planning a visit.",
  firstParagraph:
    "This project is part of Sri Supraja Infracon's real estate portfolio in the Hyderabad region.",
  description:
    "Project details, current availability and documentation can be reviewed with our team before booking.",
  tags: ["Project Details", "Location Information", "Site Visit Available"],
  imageAlt: "Sri Supraja Infracon plotted development",
};

const premiumHeroStats: Record<string, any[]> = {
  "bridge-county": [
    { icon: BadgeCheck, label: "DTCP & RERA", value: "Project Records" },
    { icon: Ruler, label: "15", value: "Acres" },
    { icon: Award, label: "211", value: "Plots" },
    { icon: GraduationCap, label: "Adjacent", value: "Woxsen University" },
    { icon: Route, label: "NH-65", value: "Abutting Supraja IRIS" },
  ],
  "sindhu-sarovar": [
    { icon: BadgeCheck, label: "DTCP", value: "Project Records" },
    { icon: Ruler, label: "150-569", value: "Sq. Yard Plots" },
    { icon: Award, label: "Gated", value: "Layout" },
    { icon: MapPinned, label: "100 Ft", value: "Road Access" },
    { icon: Route, label: "Mominpet", value: "Location" },
  ],
  "subhash-meadows": [
    { icon: BadgeCheck, label: "Layout", value: "Open Plots" },
    { icon: Ruler, label: "30 Ft+", value: "Blacktop Roads" },
    { icon: Award, label: "Planned", value: "Amenities" },
    { icon: MapPinned, label: "15 Min", value: "IIT Hyderabad" },
    { icon: Route, label: "5 Min", value: "ORR" },
  ],
};

const suprajaIrisStats = [
  { icon: Ruler, value: "Approx. 350", label: "Acres", text: "Master Plan" },
  {
    icon: MapPinned,
    value: "Around 4,000",
    label: "Units",
    text: "Master Plan Vision",
  },
  {
    icon: Building2,
    value: "5",
    label: "Acres",
    text: "Lemon Tree Resort Site",
  },
  {
    icon: Landmark,
    value: "3.5",
    label: "Acres",
    text: "Water Theme Park Area",
  },
  {
    icon: GraduationCap,
    value: "Adjacent",
    label: "Woxsen University",
    text: "Kamkole Location",
  },
];

const ProjectHero = ({ project }: ProjectHeroProps) => {
  const seo = getProjectSeo(project.slug);
  const hero = heroCopy[project.slug] ?? fallbackHero;

  const isSuprajaIris =
    project.slug === "supraja-iris-resort-plots" ||
    project.slug === "supraja-iris";

  const hasPremiumFullHero =
    project.slug === "bridge-county" ||
    project.slug === "sindhu-sarovar" ||
    project.slug === "subhash-meadows";

  if (isSuprajaIris) {
    return (
      <section className="relative overflow-hidden bg-[#F7F6F2]" aria-labelledby="supraja-iris-heading">
        <div className="grid lg:min-h-[660px] lg:grid-cols-[56%_44%]">
          <div className="relative isolate min-h-[300px] overflow-hidden bg-[#071525] sm:min-h-[430px] lg:min-h-full">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/videos/supraja-iris-hero-poster.webp')" }}>
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay muted loop playsInline preload="metadata"
                poster="/videos/supraja-iris-hero-poster.webp"
                aria-label={hero.imageAlt}
              >
                <source src="/videos/Supraja_IRIS_Hero_With_Lemon_Tree_HD.mp4" type="video/mp4" />
                <source src="/videos/supraja-iris-hero.webm" type="video/webm" />
              </video>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071525]/30 via-transparent to-[#071525]/5" aria-hidden="true" />
          </div>

          <div className="relative border-t-[5px] border-[#C5A15C] bg-[#FAF9F6] px-6 pb-12 pt-10 text-[#10233A] sm:px-10 lg:border-l-[7px] lg:border-t-0 lg:px-9 lg:pb-14 lg:pt-28 xl:px-14">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#5E6770]">
              <Link href="/" className="hover:text-[#9B7132]">Home</Link><span>/</span>
              <Link href="/projects" className="hover:text-[#9B7132]">Projects</Link><span>/</span>
              <span className="text-[#8A692F]">{project.title}</span>
            </nav>
            <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#946F35]">
              <span aria-hidden="true" className="h-px w-7 bg-[#B08B49]" />{hero.badge}
            </div>
            <h1 id="supraja-iris-heading" className="max-w-xl font-display text-[clamp(2.25rem,3.4vw,4.35rem)] font-semibold leading-[1.07] tracking-tight text-[#10233A]">
              {hero.h1}
            </h1>
            <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-[#95723A]">
              {hero.subtitle}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#475569]">
              RRR &amp; NIMZ Growth Corridor. {hero.description}
            </p>
            <p className="mt-5 text-sm font-semibold text-[#10233A]">Contact Us for Current Pricing &amp; Availability</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {hero.tags.map((item) => (
                <span key={item} className="border border-[#D8CDB8] bg-white px-3 py-2 text-xs font-semibold text-[#263749]">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#supraja-iris-enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#10233A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#A98240]">
                Request Plot Availability <Eye className="h-4 w-4" />
              </Link>
              <Link href={enquiryContactHref("site-visit", project.slug)} className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#A98240] bg-white px-5 py-3 text-sm font-semibold text-[#10233A] transition hover:bg-[#EEE6D7]">
                Request a Site Visit
              </Link>
              <a
                href="https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#A98240] bg-white px-5 py-3 text-sm font-semibold text-[#10233A] transition hover:bg-[#EEE6D7]"
              >
                <Eye className="h-4 w-4" /> View Live Plot Availability
              </a>
              <a href="/brochures/supraja-iris-brochure.pdf" download className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#A98240] px-5 py-3 text-sm font-semibold text-[#10233A] transition hover:bg-[#EEE6D7]">
                <Download className="h-4 w-4" /> Download Brochure
              </a>
            </div>
          </div>
        </div>

        <div className="border-y border-[#DDD4C3] bg-white px-5 py-9 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-0 overflow-hidden border-l border-t border-[#E5DED2] sm:grid-cols-2 lg:grid-cols-5">
            {suprajaIrisStats.map((item) => {
              const Icon = item.icon;
              return (
                <div key={`${item.value}-${item.label}`} className="flex min-h-[148px] items-start gap-3 border-b border-r border-[#E5DED2] p-5 lg:p-6">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[#A98240]" strokeWidth={1.6} />
                  <div className="min-w-0">
                    <p className="font-display text-xl font-semibold leading-tight text-[#10233A]">{item.value}</p>
                    <p className="mt-1 text-sm font-semibold text-[#10233A]">{item.label}</p>
                    <p className="mt-2 text-xs leading-5 text-[#586574]">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (hasPremiumFullHero) {
    const stats = premiumHeroStats[project.slug] ?? [];
    const isBridgeCounty = project.slug === "bridge-county";

    return (
      <section aria-labelledby="project-page-heading" className="relative overflow-hidden bg-[#F7F6F2]">
        <div className="grid lg:min-h-[690px] lg:grid-cols-[56%_44%]">
          <div className="relative min-h-[330px] overflow-hidden bg-[#071525] sm:min-h-[460px] lg:min-h-full">
            <SmartImage
              src={project.heroImage || project.image}
              alt={hero.imageAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              wrapperClassName="absolute inset-0 h-full w-full"
              imageClassName="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071525]/25 via-transparent to-[#071525]/10" aria-hidden="true" />
          </div>

          <div className="relative flex min-w-0 flex-col justify-center border-t-[5px] border-[#C5A15C] bg-[#FAF9F6] px-6 pb-12 pt-10 text-[#10233A] sm:px-10 lg:border-l-[7px] lg:border-t-0 lg:px-9 lg:pb-14 lg:pt-28 xl:px-14">
            <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#5E6770]">
              <Link href="/" className="hover:text-[#9B7132]">Home</Link><span>/</span>
              <Link href="/projects" className="hover:text-[#9B7132]">Projects</Link><span>/</span>
              <span className="text-[#8A692F]">{project.title}</span>
            </nav>

            <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#946F35]">
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#B08B49]" />{hero.badge}
            </div>

            <h1 id="project-page-heading" className="max-w-xl font-display text-[clamp(2.35rem,3.25vw,4.2rem)] font-semibold leading-[1.08] tracking-tight text-[#10233A]">
              {hero.h1}
            </h1>

            <p className="mt-6 max-w-xl text-base font-semibold leading-7 text-[#95723A]">
              {hero.subtitle}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#475569]">
              {hero.description}
            </p>

            {isBridgeCounty && (
              <div className="mt-6 border-l-[3px] border-[#B3904F] bg-[#F1EBDE] px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#815F2C]">Flexible 0% Interest EMI*</p>
                <p className="mt-2 font-display text-2xl font-semibold text-[#10233A] sm:text-3xl">
                  Starting from ₹25,000/Month*
                </p>
                <p className="mt-2 text-xs leading-5 text-[#55616D]">
                  36-month plan includes upfront and periodic additional payments. Eligibility, charges and written payment terms apply.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
                  <a href="tel:+919052996161" className="text-[#10233A] underline underline-offset-4 hover:text-[#987737]">Call for Details</a>
                  <a
                    href="https://wa.me/919052996161?text=Hi%2C%20I%20want%20complete%20details%20about%20the%20Bridge%20County%200%25%20Easy%20EMI%20offer."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#10233A] underline underline-offset-4 hover:text-[#987737]"
                  >WhatsApp for Details</a>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {hero.tags.map((item) => (
                <span key={item} className="border border-[#D8CDB8] bg-white px-3 py-2 text-[11px] font-semibold text-[#263749]">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={enquiryContactHref("site-visit", project.slug)}
                className="inline-flex min-h-12 items-center justify-center bg-[#10233A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A98240]"
              >Book Your Site Visit</Link>
              {project.availabilityMapUrl && (
                <a
                  href={project.availabilityMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center border border-[#A98240] bg-white px-5 py-3 text-sm font-semibold text-[#10233A] transition hover:bg-[#EEE6D7]"
                >View Plot Availability</a>
              )}
              {project.brochure && (
                <a
                  href={project.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center border-b border-[#A98240] px-2 py-3 text-sm font-semibold text-[#10233A] transition hover:text-[#987737]"
                >View Brochure</a>
              )}
            </div>
          </div>
        </div>

        <div className="border-y border-[#DDD4C3] bg-white px-5 py-9 lg:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden border-l border-t border-[#E5DED2] lg:grid-cols-5">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div key={`${item.label}-${item.value}`} className="flex min-h-[126px] min-w-0 items-start gap-3 border-b border-r border-[#E5DED2] p-4 sm:p-5 lg:p-6">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[#A98240]" strokeWidth={1.6} />
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold leading-tight text-[#10233A] sm:text-xl">{item.label}</p>
                    <p className="mt-2 text-xs leading-5 text-[#586574]">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#F8F6F1] pt-28">
      <div className="absolute inset-x-0 top-0 h-[470px] bg-gradient-to-br from-[#081225] via-[#0B1633] to-[#18345F]" />

      <div className="container-max relative z-10 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-200">
          <Link href="/" className="transition hover:text-[#C9A227]">
            Home
          </Link>
          <span>/</span>
          <Link href="/projects" className="transition hover:text-[#C9A227]">
            Projects
          </Link>
          <span>/</span>
          <span className="text-[#E8D7A5]">{project.title}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/35 bg-[#C9A227]/10 px-5 py-2"
        >
          <span className="h-2 w-2 rounded-full bg-[#C9A227]" />
          <span className="text-sm font-semibold text-[#E8D7A5]">
            {hero.badge}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 max-w-6xl font-display text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-7xl"
        >
          {hero.h1}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-10 max-w-4xl text-lg font-semibold leading-relaxed text-[#E8D7A5] sm:text-xl"
        >
          {hero.subtitle}
        </motion.p>

        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[32px] border border-[#EFE7D3] bg-white p-7 shadow-[0_18px_55px_rgba(11,22,51,0.10)] sm:p-8"
          >
            <p className="text-lg leading-relaxed text-[#4B5563]">
              {hero.firstParagraph}
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {hero.tags.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#E8D7A5] bg-[#FFF9E8] px-4 py-2 text-xs font-bold text-[#0B1633] sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
              {seo.internalLinks.map((link: any) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-blue-700 underline"
                >
                  {link.label}
                </Link>
              ))}

              <a
                href="https://www.rera.telangana.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline"
              >
                Telangana RERA
              </a>

              <a
                href="https://dtcp.telangana.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline"
              >
                Telangana DTCP
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-[#C9A227]/45 via-white/20 to-[#0B1633]/25 blur-xl" />

            <SmartImage
              src={project.heroImage || project.image}
              alt={hero.imageAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              wrapperClassName="relative h-[320px] w-full rounded-[32px] border border-white/60 shadow-[0_22px_70px_rgba(11,22,51,0.18)] sm:h-[420px] lg:h-full lg:min-h-[460px]"
              imageClassName="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectHero;
