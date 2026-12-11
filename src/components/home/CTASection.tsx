import Link from "next/link";

const WHATSAPP_URL =
  "https://wa.me/919052996161?text=Hi%2C%20May%20I%20know%20more%20details%20about%20the%20project%3F";

const CTASection = () => {
  return (
    <section className="bg-gradient-to-r from-[#071525] to-[#132D49] px-6 py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-8 text-left lg:grid-cols-2 lg:gap-20">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C078]">
          PLAN YOUR VISIT
        </p>

        <h2 className="mb-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
          Your Next Property Decision Starts with a Site Visit
        </h2>

        <p className="max-w-xl text-base leading-8 text-slate-300">
          Experience our projects in person. Our team will guide you through the layouts, location advantages, available plots and purchase options to help you find the right property.
        </p>

        <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
          <Link href="/projects" className="text-amber-300 underline">
            View Projects
          </Link>

          <Link href="/contact-us?intent=site-visit" className="text-amber-300 underline">
            Request a Site Visit
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-300 underline"
          >
            WhatsApp for a Site Visit
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
