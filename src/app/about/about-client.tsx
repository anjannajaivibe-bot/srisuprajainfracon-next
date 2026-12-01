"use client";

import SmartImage from "@/components/shared/SmartImage";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  Drama,
  HeartPulse,
  MapPinned,
  ShieldCheck,
  Siren,
  Users,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import ownerPhoto from "@/assets/tudi-praveen.webp";
import { projects } from "@/data/projects";

const awards = Array.from({ length: 10 }, (_, index) => ({
  image:
    index === 0
      ? "/About/Awards/Award Receipt.webp"
      : `/About/Awards/Award Receipt ${index + 1}.webp`,
  alt: `Sri Supraja Infracon award and recognition ${index + 1}`,
}));

const companyFacts = [
  ["2003", "Established"],
  ["10+", "Completed Projects"],
  ["DTCP & RERA", "Project Approval Details"],
  ["5000+", "Customers Served"],
];

const buyerFocus = [
  {
    icon: ShieldCheck,
    title: "Project Information Up Front",
    desc: "Approval references, location details, plot information and current development status are presented project by project.",
  },
  {
    icon: MapPinned,
    title: "Projects Around Hyderabad",
    desc: "Current plotted developments are located across Kamkole, Mominpet, Indrakaran and the wider Sangareddy region.",
  },
  {
    icon: BadgeCheck,
    title: "Site Visits Before Booking",
    desc: "Buyers can review the site, available plots, roads, amenities and construction progress before making a decision.",
  },
  {
    icon: Users,
    title: "Support Through Registration",
    desc: "The team assists with project selection, availability, site visits, applicable loan support and registration coordination.",
  },
];

const socialWelfare = [
  {
    icon: BookOpen,
    title: "Education Support",
    desc: "Encouraging education and supporting students to build a brighter future.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Support",
    desc: "Initiatives that promote health, well-being, and stronger communities.",
  },
  {
    icon: Siren,
    title: "Emergency Relief",
    desc: "Standing by communities and providing support during critical times.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Skill Encouragement",
    desc: "Encouraging local employment and skill development for future growth.",
  },
  {
    icon: Building2,
    title: "Community Infrastructure",
    desc: "Supporting local infrastructure and facilities that improve everyday life.",
  },
  {
    icon: Drama,
    title: "Cultural Development",
    desc: "Preserving traditions and encouraging cultural and social development.",
  },
];

const currentProjects = [
  {
    name: "Supraja IRIS",
    location: "Kamkole",
    detail: "Approx. 350 acres and approx. 4,000 units in the resort-style master plan",
    href: "/projects/supraja-iris-resort-plots",
  },
  {
    name: "Bridge County",
    location: "Kamkole",
    detail: "15-acre plotted enclave within Supraja IRIS",
    href: "/projects/bridge-county",
  },
  {
    name: "Sindhu Sarovar",
    location: "Mominpet",
    detail: "Plotted development with multiple plot-size options",
    href: "/projects/sindhu-sarovar",
  },
  {
    name: "Subhash Meadows",
    location: "Indrakaran",
    detail: "Affordable open plots with planned infrastructure",
    href: "/projects/subhash-meadows",
  },
];

const milestones = [
  {
    year: "2003",
    title: "Sri Supraja Infracon Established",
    desc: "The company began its real estate development journey with residential and plotted projects in Telangana.",
  },
  {
    year: "Completed Portfolio",
    title: "Residential and Plotted Projects Delivered",
    desc: "The completed portfolio includes apartments, villas and plotted developments in and around Hyderabad.",
  },
  {
    year: "2024",
    title: "Supraja IRIS Launched",
    desc: "Supraja IRIS at Kamkole expanded the portfolio into a large resort-style plotted development with hospitality and recreation components.",
  },
  {
    year: "2026",
    title: "Four Current Plotted Developments",
    desc: "Supraja IRIS, Bridge County, Sindhu Sarovar and Subhash Meadows form the current plotted project portfolio shown on this website.",
  },
];

export default function AboutClient() {
  const awardsScrollRef = useRef<HTMLDivElement>(null);
  const scrollAwards = (direction: "left" | "right") => {
    awardsScrollRef.current?.scrollBy({
      left: direction === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FAF9F6] text-[#10233A]">
      {/* Editorial cover: company identity and authentic architectural imagery */}
      <section className="relative pt-20" aria-labelledby="about-heading">
        <div className="grid lg:min-h-[710px] lg:grid-cols-[52%_48%]">
          <div className="relative flex flex-col justify-center bg-[#FAF9F6] px-6 py-16 sm:px-10 lg:px-12 lg:py-24 xl:px-[max(3.5rem,calc((100vw-1440px)/2))]">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#95723A]">
              <span className="h-px w-10 bg-[#B99A5A]" aria-hidden="true" />
              About Sri Supraja Infracon
            </div>
            <h1 id="about-heading" className="max-w-[750px] font-display text-[clamp(3.3rem,5vw,6.3rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#10233A]">
              Sri Supraja Infracon
              <span className="mt-5 block font-display text-[0.45em] font-normal italic leading-[1.18] tracking-[-0.02em] text-[#9A773B]">
                Real Estate Development Since 2003
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-[1.85] text-[#53606B] sm:text-lg">
              Sri Supraja Infracon is the real estate development wing of Supraja Group,
              with experience across plotted developments, apartments and villas in and
              around Hyderabad. Current projects include approved open plot developments
              at Kamkole, Mominpet and Indrakaran.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="#our-story" className="inline-flex min-h-12 items-center bg-[#10233A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A773B]">
                Explore Our Story <span aria-hidden="true" className="ml-3">↗</span>
              </Link>
              <Link href="/projects" className="inline-flex min-h-12 items-center border border-[#C1AC81] px-6 py-3 text-sm font-semibold text-[#10233A] transition hover:bg-[#EEE8DB]">
                Our Projects
              </Link>
            </div>
            <p className="mt-12 text-xs uppercase tracking-[0.15em] text-[#8A8F91]">Sri Supraja Infracon / Company Profile</p>
          </div>
          <div className="relative isolate min-h-[350px] bg-[#071525] sm:min-h-[480px] lg:min-h-full">
            <Image
              src={heroBg}
              alt="Sri Supraja Infracon real estate development near Hyderabad"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071525]/40 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute bottom-7 left-7 border-l-2 border-[#C8AA67] bg-[#071525]/75 px-5 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#F5E7C8] backdrop-blur-sm">
              Hyderabad &amp; Telangana
            </div>
          </div>
        </div>
        <div className="border-y border-[#DBD2C2] bg-white px-5 sm:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {companyFacts.map(([number, label]) => (
              <div key={label} className="min-h-[110px] border-b border-r border-[#E9E2D8] px-5 py-6 last:border-r-0 lg:border-b-0 lg:px-8">
                <p className="font-display text-2xl font-semibold text-[#10233A] sm:text-3xl">{number}</p>
                <p className="mt-2 text-xs leading-5 text-[#66707A]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story and documented milestones: preserve all original timeline text */}
      <section id="our-story" className="scroll-mt-24 bg-[#F7F6F2] px-6 py-20 sm:px-10 lg:py-32" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#97743B]">01 / Our Story</p>
            <h2 id="story-heading" className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
              Building History
            </h2>
            <p className="mt-6 text-base leading-8 text-[#53606B]">
              From humble beginnings to landmark developments, Sri Supraja Infracon&apos;s journey reflects a steady commitment to approvals, transparency, customer confidence and responsible real estate development.
            </p>
          </div>
          <div className="border-t border-[#C8BCA8]">
            {milestones.map((item, index) => (
              <article key={`${item.year}-${item.title}`} className="grid gap-4 border-b border-[#DCD5CA] py-8 sm:grid-cols-[135px_1fr] sm:gap-7">
                <p className="font-display text-lg font-semibold text-[#97743B]">{item.year}</p>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#8D9295]">Chapter {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#10233A] md:text-3xl">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-[#53606B]">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership: unchanged portrait and unchanged existing statement */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:py-32" aria-labelledby="chairman-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24">
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 hidden h-[55%] w-[70%] border border-[#CEBA8F] lg:block" aria-hidden="true" />
            <SmartImage
              src={ownerPhoto}
              alt="Tudi Praveen Chairman and Managing Director of Sri Supraja Infracon"
              className="relative h-[460px] w-full lg:h-[650px]"
              imageClassName="object-cover object-top"
            />
            <p className="mt-5 border-l-2 border-[#B8995D] pl-4 text-xs uppercase tracking-[0.17em] text-[#7A7871]">Leadership / Sri Supraja Infracon</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#97743B]">02 / Chairman’s Message</p>
            <h2 id="chairman-heading" className="mt-6 max-w-2xl font-display text-4xl font-semibold leading-[1.13] tracking-tight md:text-5xl">
              A Message from the Chairman
            </h2>
            <div className="mt-8 space-y-6 border-t border-[#DFD8CC] pt-8 text-base leading-[1.9] text-[#53606B]">
                  <p>
                    “Over the past 24 years, Sri Supraja Infracon has grown
                    with a simple belief: trust is the foundation of every
                    successful development.”
                  </p>

                  <p>
                    What began as a vision to create quality communities has
                    evolved into a mission to shape destinations that inspire
                    growth, opportunity, and a better way of living.
                  </p>

                  <p>
                    We have had the privilege of contributing to the growth of
                    Hyderabad and Telangana through residential communities,
                    approved layouts, plotted developments, and large-scale real
                    estate ventures.
                  </p>

                  <p>
                    Today, developments such as Supraja IRIS, Bridge County,
                    Sindhu Sarovar, and Subhash Meadows represent the next
                    chapter of our journey.
                  </p>

                  <p>
                    As we look ahead, our commitment remains unwavering in
                    upholding the highest standards of integrity, transparency,
                    and customer trust.
                  </p>
            </div>
            <div className="mt-9 border-l-[3px] border-[#AD8C50] pl-5">
              <p className="font-display text-2xl font-semibold text-[#10233A]">Tudi Praveen</p>
              <p className="mt-1 text-sm text-[#53606B]">Chairman &amp; Managing Director</p>
              <p className="text-sm text-[#53606B]">Sri Supraja Infracon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio with real existing project imagery and unchanged project destinations */}
      <section className="bg-[#F7F6F2] px-6 py-20 sm:px-10 lg:py-32" aria-labelledby="portfolio-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-6 border-b border-[#D4C7B2] pb-9 lg:grid-cols-[1fr_0.65fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#97743B]">03 / Our Portfolio</p>
              <h2 id="portfolio-heading" className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
                Developments That Tell Our Story
              </h2>
            </div>
            <p className="max-w-md text-base leading-8 text-[#53606B] lg:justify-self-end">
              Current plotted developments across Kamkole, Mominpet and Indrakaran. Explore each project&apos;s location, documentation and current development.
            </p>
          </div>
          <div className="mt-12 space-y-12 lg:space-y-20">
            {currentProjects.map((item, index) => {
              const project = projects.find((entry) => entry.link === item.href);
              return (
                <article key={item.href} className={`grid items-center gap-7 lg:grid-cols-2 lg:gap-0 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <Link href={item.href} aria-label={`Explore ${item.name}`} className="group relative block min-h-[280px] overflow-hidden bg-[#10233A] sm:min-h-[410px] lg:min-h-[490px]">
                    {project && (
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071525]/35 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.18em] text-white">Project {String(index + 1).padStart(2, "0")}</span>
                  </Link>
                  <div className={`relative bg-white px-7 py-10 sm:px-10 lg:py-14 xl:px-14 ${index % 2 ? "lg:mr-[-35px] lg:border-r-[5px]" : "lg:ml-[-35px] lg:border-l-[5px]"} z-10 border-[#C1A166] shadow-[0_14px_50px_rgba(10,25,40,0.06)]`}>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#98763C]">{item.location}</p>
                    <h3 className="mt-5 font-display text-3xl font-semibold leading-tight text-[#10233A] sm:text-4xl">{item.name}</h3>
                    <p className="mt-5 max-w-md text-base leading-8 text-[#53606B]">{item.detail}</p>
                    <Link href={item.href} className="mt-8 inline-flex items-center border-b border-[#9C783D] pb-1 text-sm font-semibold text-[#10233A] transition hover:text-[#9C783D]">
                      View project details <span className="ml-3" aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Buyer journey: typography-led numbered editorial columns */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:py-32" aria-labelledby="buyer-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#97743B]">04 / How We Work With Buyers</p>
              <h2 id="buyer-heading" className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl">
                What Buyers Can Review Before Choosing a Project
              </h2>
              <p className="mt-6 text-base leading-8 text-[#53606B]">
                Our project pages are designed to help buyers compare facts such as approvals,
                location, plot options, current development and site-visit information.
              </p>
            </div>
            <div className="grid gap-x-9 gap-y-0 sm:grid-cols-2">
              {buyerFocus.map((item, index) => (
                <article key={item.title} className="border-t border-[#D8CEBE] py-7">
                  <p className="font-display text-3xl font-semibold text-[#AD8C50]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#10233A]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#53606B]">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preserve all six community initiative descriptions without unverified numerical claims */}
      <section className="bg-[#10233A] px-6 py-20 text-white sm:px-10 lg:py-28" aria-labelledby="community-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.74fr_1.26fr] lg:gap-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C485]">05 / Community Initiatives</p>
              <h2 id="community-heading" className="mt-6 font-display text-4xl font-semibold leading-[1.1] md:text-5xl">
                Areas of Community Support
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-300">
                A project&apos;s value doesn&apos;t end at the boundary wall. Sri Supraja Infracon extends its commitment into the people and places it builds around, through education, healthcare access, local skilling and cultural preservation.
              </p>
              <div className="mt-10 border-l-2 border-[#C9AA70] pl-6">
                <h3 className="font-display text-2xl font-semibold">Community Participation</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  These activities sit alongside the company&apos;s real estate work and reflect
                  its involvement with the communities around its operations.
                </p>
              </div>
            </div>
            <div className="grid gap-x-9 sm:grid-cols-2">
              {socialWelfare.map((item, index) => (
                <article key={item.title} className="border-t border-white/20 py-6">
                  <p className="text-xs font-semibold text-[#DEBA79]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Archive carousel: retains existing ten award images and usable controls */}
      <section className="bg-[#FAF9F6] px-6 py-20 sm:px-10 lg:py-28" aria-labelledby="awards-heading">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-7 border-b border-[#D8CCB9] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#97743B]">06 / Awards &amp; Recognition</p>
              <h2 id="awards-heading" className="mt-5 font-display text-4xl font-semibold leading-tight md:text-5xl">Recognized for Excellence, Trusted for Integrity</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#53606B]">
                These recognitions reflect our commitment to quality, transparency, customer satisfaction and responsible real estate development over the years.
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label="Scroll awards left" onClick={() => scrollAwards("left")} className="grid h-11 w-11 place-items-center border border-[#CFC1A8] text-[#10233A] transition hover:bg-[#10233A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10233A]">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Scroll awards right" onClick={() => scrollAwards("right")} className="grid h-11 w-11 place-items-center border border-[#CFC1A8] text-[#10233A] transition hover:bg-[#10233A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10233A]">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div ref={awardsScrollRef} aria-label="Company awards and recognition photo gallery" className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5">
            {awards.map((award) => (
              <figure key={award.image} className="min-w-[250px] snap-start overflow-hidden border border-[#E7DECF] bg-white sm:min-w-[330px]">
                <img src={award.image} alt={award.alt} loading="lazy" className="h-[255px] w-full object-contain p-2 sm:h-[320px]" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071525] px-6 py-20 text-white sm:px-10 lg:py-24" aria-labelledby="about-cta-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B77B]">Explore Our Work</p>
            <h2 id="about-cta-heading" className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.1] md:text-5xl">
              Want to Review a Current Project?
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
              Compare project locations, approval details, current development and available plot
              options, or contact our team to arrange a site visit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <Link href="/projects" className="inline-flex min-h-12 items-center bg-[#D6B77B] px-6 py-3 text-sm font-semibold text-[#071525] transition hover:bg-white">
              View Projects
            </Link>
            <Link href="/contact-us" className="inline-flex min-h-12 items-center border border-[#D6B77B] px-6 py-3 text-sm font-semibold text-[#F4E4C8] transition hover:bg-[#D6B77B] hover:text-[#071525]">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
