import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReadingProgress from "@/components/blog/ReadingProgress";
import { extractFaqSchema } from "@/lib/blog-schema";

const BLOG_DIR = path.join(process.cwd(), "content/blog");
const SITE_URL = "https://www.srisuprajainfracon.com";

const CONSOLIDATED_BLOG_DESTINATIONS: Record<string, string> = {
  "open-plots-in-hyderabad": "/open-plots-and-resorts-in-hyderabad",
  "best-open-plots-in-hyderabad-for-sale":
    "/open-plots-and-resorts-in-hyderabad",
  "top-open-plots-resorts-hyderabad": "/open-plots-and-resorts-in-hyderabad",
  "best-open-plots-resorts-in-hyderabad":
    "/open-plots-and-resorts-in-hyderabad",
  "dtcp-approved-plots-in-hyderabad":
    "/blog/dtcp-rera-approved-plots-in-hyderabad",
};

const SEARCH_BUYER_PATHS: Record<
  string,
  { title: string; description: string; projectHref: string; projectLabel: string; campaign: string; projectSlug?: string; keepAcquisition?: boolean }
> = {
  "what-is-dtcp-approval-in-hyderabad": {
    title: "Apply this approval checklist to a real project",
    description: "Compare available plot projects and verify the relevant DTCP layout and TG RERA references for the exact phase before a site visit.",
    projectHref: "/project-verification",
    projectLabel: "Review Project Approval Records",
    campaign: "dtcp-layout-guide"
  },
  "what-is-survey-number-in-land": {
    title: "Checking survey details before a plot visit?",
    description: "Explore project locations, survey references and supporting documentation before selecting a plot. Ask the team about the exact phase.",
    projectHref: "/project-verification",
    projectLabel: "Check Project Survey References",
    campaign: "survey-number-guide"
  },
  "how-to-choose-the-right-plot-size": {
    title: "Compare plot options before deciding",
    description: "Compare location, dimensions, frontage and project availability. Confirm the current options with our team before arranging a site visit.",
    projectHref: "/projects",
    projectLabel: "Compare Supraja Plotted Projects",
    campaign: "plot-size-guide"
  },
  "sale-deed-vs-title-deed-buying-a-plot": {
    title: "Compare projects with documented title and approval references",
    description: "Shortlist a project, then request the relevant title documents and verify the exact plot and phase with an independent professional.",
    projectHref: "/project-verification",
    projectLabel: "Review Project Documents",
    campaign: "title-deed-guide",
    keepAcquisition: true
  },
  "what-is-mother-deed-in-real-estate": {
    title: "Put the ownership checklist into practice",
    description: "Explore current plotted developments and ask for the title chain, survey details and applicable layout documents for your shortlisted plot.",
    projectHref: "/open-plots-and-resorts-in-hyderabad",
    projectLabel: "Compare Current Projects",
    campaign: "mother-deed-guide",
    keepAcquisition: true
  },
  "open-plots-on-emi-in-hyderabad": {
    title: "Explore the Bridge County Easy EMI plan",
    description: "See the project at Kamkole and request the complete written payment schedule, including upfront and periodic payments, charges and eligible plots.",
    projectHref: "/projects/bridge-county",
    projectLabel: "Explore Bridge County",
    campaign: "plot-emi-guide",
    projectSlug: "bridge-county"
  },
  "open-plots-near-sadashivapet-under-30-lakhs": {
    title: "Compare actual plot options near Sadashivapet",
    description: "Explore plots at Bridge County within the Supraja IRIS development and request current availability and a written quotation. The budget examples in this guide are not current project quotations.",
    projectHref: "/projects/bridge-county",
    projectLabel: "View Bridge County",
    campaign: "sadashivapet-budget-guide",
    projectSlug: "bridge-county"
  },
  "what-is-property-tax-assessment-number": {
    title: "Researching the documents for your next plot?",
    description: "A tax assessment number and a survey number are different. Compare project records and request the relevant documents for the plot you are considering.",
    projectHref: "/telangana-plot-verification",
    projectLabel: "Read the Plot Verification Guide",
    campaign: "property-tax-guide"
  },
  "kamkole-real-estate-investment-hotspot": {
    title: "Visit plotted developments in the Kamkole corridor",
    description: "Explore Supraja IRIS and Bridge County near Kamkole, review the phase-specific project records and request current availability and site-visit information.",
    projectHref: "/projects/supraja-iris-resort-plots",
    projectLabel: "Explore Supraja IRIS at Kamkole",
    campaign: "kamkole-corridor-guide"
  },
  "plot-registration-process-in-telangana": {
    title: "Planning a plot purchase in Telangana?",
    description: "Before registration, compare the plot details with the title documents and relevant project records. Ask for a site visit and an explanation of the documents.",
    projectHref: "/projects",
    projectLabel: "See Current Supraja Projects",
    campaign: "telangana-plot-registration"
  }
};

const CONSOLIDATED_BLOG_SLUGS = new Set(
  Object.keys(CONSOLIDATED_BLOG_DESTINATIONS),
);

type BlogPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  metaDescription?: string;
  canonical?: string;
  date: string;
  modified?: string;
  featuredImage?: string;
  imageAlt?: string;
  imageCaption?: string;
  ogTitle?: string;
  ogDescription?: string;
  audience?: "channel-partner";
  excerpt?: string;
  content: string;
  category?: string;
};

type TocItem = {
  id: string;
  text: string;
  level: number;
};

function stripHtml(html = "") {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeBlogContent(content = "") {
  return content
    .replace(
      /<script[^>]*type=["']application\/ld\+json["'][\s\S]*?<\/script>/gi,
      "",
    )
    .replace(/<!--\s*\[et_pb_line_break_holder\]\s*-->/gi, "")
    .replace(/\[\/?et_pb[^\]]*\]/gi, "")
    .replace(/<\/?pee[^>]*>/gi, "p")
    .replace(/<p>\s*<\/p>/gi, "")
    .replace(/<p>\s*<\/ul>/gi, "</ul>")
    .replace(/<ul>\s*<\/p>/gi, "<ul>")
    .replace(/<p>\s*<\/div>/gi, "</div>")
    .replace(/<div([^>]*)>\s*<\/p>/gi, "<div$1>")
    .replace(
      /https?:\/\/(?:www\.)?suprajairis\.com\/?/gi,
      `${SITE_URL}/projects/supraja-iris-resort-plots`,
    )
    .replace(/https?:\/\/(?:www\.)?srisuprajainfracon\.com/gi, SITE_URL)
    .replace(
      new RegExp(
        `href=["']${SITE_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^"']*)["']`,
        "gi",
      ),
      (_match, pathValue) => `href="${pathValue || "/"}"`,
    )
    .replace(
      /href=["']\/(?:blog\/)?(open-plots-in-hyderabad|best-open-plots-in-hyderabad-for-sale|top-open-plots-resorts-hyderabad|best-open-plots-resorts-in-hyderabad|dtcp-approved-plots-in-hyderabad)\/?["']/gi,
      (_match, slug) => `href="${CONSOLIDATED_BLOG_DESTINATIONS[slug]}"`,
    )
    .replace(
      /href=["']\/((?:best-plots-in-hyderabad|rera-approved-plots-hyderabad-guide|hyderabad-real-estate-market-trends-2025|hyderabad-investment-areas|plots-near-orr-hyderabad)\/?)["']/gi,
      (_match, legacySlug) => `href="/blog/${legacySlug.replace(/\/$/, "")}"`,
    )
    .replace(
      /href=["'](\/(?!$|#)[^"'#?]+)\/["']/gi,
      (_match, internalPath) => `href="${internalPath}"`,
    )
    .replace(
      /\/about\/wp-content\/uploads\/2025\/12\/A03-1-1024x576\.webp/gi,
      "/uploads/blog/plots-near-orr-hyderabad-2di86icu.webp",
    )
    .replace(
      /\/uploads\/blog\/rera-hmda-dtcp-comparison\.webp/gi,
      "/uploads/blog/hmda-vs-dtcp-vs-rera.webp",
    )
    .replace(
      /<a\s+([^>]*href=["']https?:\/\/[^"']+["'][^>]*)>/gi,
      (match, attrs) => {
        if (/\btarget=/i.test(attrs)) return match;
        return `<a ${attrs} target="_blank" rel="noopener noreferrer">`;
      },
    )
    .trim();
}

function slugify(text: string) {
  return stripHtml(text)
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function calculateReadingTime(content: string) {
  const words = stripHtml(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function addHeadingIds(content: string) {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();

  const updatedContent = content.replace(
    /<h([2-3])([^>]*)>(.*?)<\/h\1>/gi,
    (match, level, attrs, headingText) => {
      const cleanText = stripHtml(headingText);
      let id = slugify(cleanText);

      if (!id) return match;

      const count = usedIds.get(id) || 0;
      usedIds.set(id, count + 1);

      if (count > 0) id = `${id}-${count + 1}`;

      toc.push({
        id,
        text: cleanText,
        level: Number(level),
      });

      if (attrs.includes("id=")) return match;

      return `<h${level}${attrs} id="${id}">${headingText}</h${level}>`;
    },
  );

  return { content: updatedContent, toc };
}

function getPost(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const RELATED_STOP_WORDS = new Set([
  "about",
  "after",
  "approved",
  "before",
  "best",
  "buying",
  "complete",
  "guide",
  "hyderabad",
  "investment",
  "plots",
  "property",
  "real",
  "estate",
  "simple",
  "telangana",
  "what",
  "when",
  "with",
]);

function getRelatedKeywords(post: BlogPost) {
  return new Set(
    stripHtml(
      `${post.title} ${post.metaDescription || ""} ${post.category || ""}`,
    )
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 3 && !RELATED_STOP_WORDS.has(word)),
  );
}

function getRelatedPosts(currentPost: BlogPost): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const currentKeywords = getRelatedKeywords(currentPost);

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) =>
      JSON.parse(fs.readFileSync(path.join(BLOG_DIR, file), "utf8")),
    )
    .filter(
      (post) =>
        post.slug !== currentPost.slug &&
        !CONSOLIDATED_BLOG_SLUGS.has(post.slug),
    )
    .map((post) => {
      const sharedKeywords = [...getRelatedKeywords(post)].filter((keyword) =>
        currentKeywords.has(keyword),
      ).length;
      const categoryScore =
        post.category && post.category === currentPost.category ? 3 : 0;

      return {
        post,
        score: sharedKeywords * 2 + categoryScore,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.post.date).getTime() - new Date(a.post.date).getTime(),
    )
    .slice(0, 3)
    .map(({ post }) => post);
}

export async function generateStaticParams() {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => ({
      slug: file.replace(".json", ""),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  const title = post.seoTitle || stripHtml(post.title);
  const description = post.metaDescription || stripHtml(post.excerpt || "");
  const canonical = `${SITE_URL}/blog/${slug}`;
  const image = post.featuredImage
    ? `${SITE_URL}${post.featuredImage}`
    : `${SITE_URL}/og-image.jpg`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title:
        post.audience === "channel-partner" ? post.ogTitle || title : title,
      description:
        post.audience === "channel-partner"
          ? post.ogDescription || description
          : description,
      type: "article",
      url: canonical,
      images: [
        {
          url: image,
          width: 1600,
          height: 900,
          alt: post.imageAlt || stripHtml(post.title),
        },
      ],
      publishedTime: post.date,
      modifiedTime: post.modified || post.date,
      authors: ["Sri Supraja Infracon Editorial Team"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post);
  const cleanPostContent = sanitizeBlogContent(post.content);
  const { content, toc } = addHeadingIds(cleanPostContent);

  const title = stripHtml(post.title);
  const description = post.metaDescription || stripHtml(post.excerpt || "");
  const canonical = `${SITE_URL}/blog/${slug}`;
  const image = post.featuredImage
    ? `${SITE_URL}${post.featuredImage}`
    : `${SITE_URL}/og-image.jpg`;

  const readingTime = calculateReadingTime(cleanPostContent);
  const wordCount = stripHtml(cleanPostContent)
    .split(/\s+/)
    .filter(Boolean).length;
  const category = post.category || "Investment Guide";
  const isPartnerGuide = post.audience === "channel-partner";
  const buyerPath = SEARCH_BUYER_PATHS[slug];

  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedModifiedDate = new Date(
    post.modified || post.date,
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    headline: title,
    description,
    image: [image],
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#editorial-team`,
      name: "Sri Supraja Infracon Editorial Team",
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    datePublished: post.date,
    dateModified: post.modified || post.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: "en-IN",
    articleSection: category,
    keywords: [...getRelatedKeywords(post)].join(", "),
    wordCount,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: canonical,
      },
    ],
  };

  const faqSchema = extractFaqSchema(content);

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <nav className="mb-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-[#765D00]">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/blog" className="hover:text-[#765D00]">
            Blog
          </Link>{" "}
          / <span className="text-[#12251d]">{title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-3xl bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#765D00]">
                  Table of Contents
                </p>

                <nav className="mt-5 space-y-3">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm leading-snug transition hover:text-[#765D00] ${
                        item.level === 3
                          ? "ml-4 text-gray-500"
                          : "font-medium text-[#12251d]"
                      }`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}

          <article className="max-w-5xl">
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#765D00]">
              <span>{category}</span>
              <span className="text-gray-400">•</span>
              <span>{formattedDate}</span>
              <span className="text-gray-400">•</span>
              <span>{readingTime} min read</span>
            </div>

            <h1
              className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#12251d] md:text-5xl"
              dangerouslySetInnerHTML={{ __html: post.title }}
            />

            <div className="mt-5 flex flex-wrap gap-3 text-sm text-gray-600">
              <span>By Sri Supraja Infracon Editorial Team</span>
              <span className="text-gray-400">•</span>
              <span>Last updated: {formattedModifiedDate}</span>
            </div>

            {post.metaDescription && (
              <p className="mt-6 max-w-4xl text-lg leading-8 text-[#3d463f]">
                {post.metaDescription}
              </p>
            )}

            {post.featuredImage && (
              <div className="relative mt-10 h-[260px] overflow-hidden rounded-3xl bg-gray-100 shadow-sm md:h-[460px]">
                <Image
                  src={post.featuredImage}
                  alt={post.imageAlt || title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 900px"
                  className="object-cover"
                />
              </div>
            )}

            {post.imageCaption && (
              <p className="mt-3 text-sm text-slate-600">{post.imageCaption}</p>
            )}

            {isPartnerGuide && (
              <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-6">
                <p className="text-lg font-semibold text-slate-950">
                  Ready to explore a partnership?
                </p>
                <p className="mt-2 leading-7 text-slate-600">
                  Introduce yourself and discuss the opportunity with our team.
                </p>
                <Link
                  href="/careers"
                  data-track-label="Channel partner blog: introduction CTA"
                  className="mt-4 inline-flex rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Explore partnership details
                </Link>
              </div>
            )}

            {!isPartnerGuide && buyerPath && (
              <aside
                aria-label="Next steps for buyers"
                className="mt-9 rounded-2xl border border-[#DED4BD] bg-white px-6 py-6 shadow-sm sm:px-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6500]">Practical next step</p>
                <h2 className="mt-3 font-display text-xl font-semibold text-[#12251d] sm:text-2xl">
                  {buyerPath.title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                  {buyerPath.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={buyerPath.projectHref}
                    data-track-label={`Blog project exploration: ${buyerPath.campaign}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#0B1633] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#765D00]"
                  >
                    {buyerPath.projectLabel}
                  </Link>
                  <Link
                    href={buyerPath.projectSlug
                      ? `/contact-us?intent=site-visit&project=${buyerPath.projectSlug}`
                      : buyerPath.keepAcquisition
                        ? "/contact-us?intent=site-visit"
                        : `/contact-us?utm_source=blog&utm_medium=internal&utm_campaign=${buyerPath.campaign}`}
                    data-track-label={`Blog qualified site visit: ${buyerPath.campaign}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-[#B79B65] bg-white px-5 py-3 text-sm font-semibold text-[#12251d] transition hover:bg-[#F8F6F1]"
                  >
                    Request a Site Visit
                  </Link>
                </div>
              </aside>
            )}

            {toc.length > 0 && (
              <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm lg:hidden">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#765D00]">
                  Table of Contents
                </p>

                <nav className="mt-5 space-y-3">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-sm font-medium text-[#12251d] hover:text-[#765D00]"
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            <div
              className="
                prose prose-lg md:prose-xl
                mt-12 max-w-none scroll-smooth

                prose-headings:scroll-mt-28
                prose-headings:font-display
                prose-headings:tracking-tight
                prose-headings:text-[#12251d]

                prose-h2:mt-16
                prose-h2:mb-6
                prose-h2:border-b
                prose-h2:border-[#d6c7a3]
                prose-h2:pb-3
                prose-h2:text-3xl
                md:prose-h2:text-4xl

                prose-h3:mt-12
                prose-h3:mb-4
                prose-h3:text-2xl
                md:prose-h3:text-3xl

                prose-p:mb-7
                prose-p:leading-9
                prose-p:text-[#3d463f]

                prose-strong:text-[#12251d]

                prose-a:font-semibold
                prose-a:text-blue-700
                prose-a:underline prose-a:underline-offset-4
                hover:prose-a:text-blue-800

                prose-ul:my-8
                prose-ol:my-8
                prose-li:mb-2
                prose-li:leading-8
                prose-li:text-[#3d463f]

                prose-figcaption:text-slate-600
                prose-img:my-12
                prose-img:rounded-3xl
                prose-img:shadow-lg

                prose-blockquote:rounded-r-2xl
                prose-blockquote:border-l-[#b08a3c]
                prose-blockquote:bg-[#f5efe2]
                prose-blockquote:px-6
                prose-blockquote:py-4

                prose-table:border
                prose-table:border-collapse
                prose-th:bg-[#12251d]
                prose-th:p-4
                prose-th:text-white
                prose-td:p-4
              "
              dangerouslySetInnerHTML={{ __html: content }}
            />

            <section className="mt-16 border-t border-gray-200 pt-10">
              <h2 className="font-display text-2xl font-semibold text-[#12251d]">
                Explore Premium Projects
              </h2>

              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/projects/supraja-iris-resort-plots"
                  className="rounded-full bg-[#12251d] px-5 py-3 text-white hover:bg-[#765D00]"
                >
                  Supraja IRIS
                </Link>

                <Link
                  href="/projects/bridge-county"
                  className="rounded-full border bg-white px-5 py-3 text-[#12251d] hover:border-[#b08a3c]"
                >
                  Bridge County
                </Link>

                <Link
                  href="/projects/sindhu-sarovar"
                  className="rounded-full border bg-white px-5 py-3 text-[#12251d] hover:border-[#b08a3c]"
                >
                  Sindhu Sarovar
                </Link>

                <Link
                  href="/projects"
                  className="rounded-full border bg-white px-5 py-3 text-[#12251d] hover:border-[#b08a3c]"
                >
                  View All Projects
                </Link>
              </div>
            </section>

            {relatedPosts.length > 0 && (
              <section className="mt-16 border-t border-gray-200 pt-10">
                <h2 className="font-display text-2xl font-semibold text-[#12251d]">
                  Related Blogs
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                  {relatedPosts.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-lg"
                    >
                      <h3
                        className="text-lg font-semibold leading-snug text-[#12251d]"
                        dangerouslySetInnerHTML={{ __html: item.title }}
                      />
                      <p className="mt-3 line-clamp-3 text-sm text-gray-600">
                        {stripHtml(item.excerpt || item.metaDescription || "")}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {isPartnerGuide ? (
              <section className="mt-16 rounded-3xl bg-[#102749] p-8 text-white">
                <h2 className="font-display text-2xl font-semibold">
                  Build your next property partnership
                </h2>
                <p className="mt-3 leading-7 text-slate-200">
                  Connect with Sri Supraja Infracon to discuss your experience,
                  project interests and the proposed working arrangement.
                </p>
                <Link
                  href="/careers"
                  data-track-label="Channel partner blog: closing CTA"
                  className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 font-semibold text-blue-800 hover:bg-blue-50"
                >
                  Enquire about becoming a partner
                </Link>
              </section>
            ) : (
              <section className="mt-16 rounded-3xl bg-[#12251d] p-8 text-white">
                <h2 className="font-display text-2xl font-semibold">
                  Exploring Open Plots Near Hyderabad?
                </h2>
                <p className="mt-3 text-white/80">
                  Explore premium plotted developments by Sri Supraja Infracon
                  across Hyderabad growth corridors.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/projects"
                    className="rounded-full bg-[#765D00] px-6 py-3 font-semibold text-white"
                  >
                    Explore Projects
                  </Link>
                  <Link
                    href="/contact-us"
                    className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white"
                  >
                    Schedule Site Visit
                  </Link>
                </div>
              </section>
            )}
          </article>
        </div>
      </section>
    </main>
  );
}
