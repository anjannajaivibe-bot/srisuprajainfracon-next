const site = "https://www.srisuprajainfracon.com";

export type ShareProject = {
  title: string;
  link: string;
  brochure: string;
  availabilityMapUrl: string;
};

export function buildProjectPackMessage(name: string, projects: readonly ShareProject[]) {
  const cleanName = name.replace(/\s+/g, " ").trim();
  return [
    cleanName ? `Hello ${cleanName} garu,` : "Hello,",
    "Thank you for your enquiry with *Sri Supraja Infracon*.",
    "Please explore our projects at Kamkole, adjacent to Woxsen University and abutting NH-65.",
    ...projects.map(project => [
      `*${project.title.toUpperCase()}*`,
      `📄 Project Brochure: ${new URL(project.brochure, site).href}`,
      `🌐 Project Details: ${new URL(project.link, site).href}`,
      `📍 Live Plot Availability: ${project.availabilityMapUrl}`,
    ].join("\n")),
    "*LEMON TREE RESORT*\n📸 Construction Progress (October 2026): " + site + "/projects/supraja-iris/gallery/supraja-iris-gallery-1.webp",
    "Please let me know a convenient time to discuss further and arrange your site visit.",
  ].join("\n\n");
}

export function buildWhatsappUrl(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  const whatsappPhone = local.length === 10 ? `91${local}` : local.startsWith("91") ? local : `91${local}`;
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(text)}`;
}
