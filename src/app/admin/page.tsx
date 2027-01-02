import AdminClient from "./admin-client";
import { projects } from "@/data/projects";
import type { ShareProject } from "@/lib/admin-whatsapp";
import { PRIMARY_ADMIN_EMAIL, getLoggedInCrmUser } from "@/lib/admin-auth";

export default async function AdminPage() {
  const currentUser = await getLoggedInCrmUser();
  const shareProjects: ShareProject[] = currentUser?.email === PRIMARY_ADMIN_EMAIL
    ? projects.filter(project => ["supraja-iris", "bridge-county"].includes(project.id))
      .flatMap(({ title, link, brochure, availabilityMapUrl }) => brochure && availabilityMapUrl
        ? [{ title, link, brochure, availabilityMapUrl }] : [])
    : [];
  return (
    <>
      <nav className="border-b border-slate-800 bg-slate-950 px-3 py-2 text-sm sm:px-6 sm:py-3 text-white">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 items-center gap-1 sm:flex sm:flex-wrap sm:gap-3">
          <span className="hidden sm:block mr-2 font-bold text-[#D4AF37]">Admin</span>
          <a href="/admin" aria-current="page" className="flex min-h-11 items-center justify-center rounded-lg bg-white/10 px-2 py-2 text-center font-semibold sm:px-4">
            Leads
          </a>
          <a
            href="/admin/subscribers"
            className="flex min-h-11 items-center justify-center rounded-lg px-2 py-2 text-center font-semibold text-slate-200 sm:px-4 transition hover:bg-white/10 hover:text-white"
          >
            Subscribers
          </a>
          <a
            href="/admin/clicks"
            className="flex min-h-11 items-center justify-center rounded-lg px-2 py-2 text-center font-semibold text-slate-200 sm:px-4 transition hover:bg-white/10 hover:text-white"
          >
            Website Clicks
          </a>
          {currentUser?.isAdmin && (
            <a
              href="/admin/whatsapp"
              className="flex min-h-11 items-center justify-center rounded-lg px-2 py-2 text-center font-semibold text-slate-200 sm:px-4 transition hover:bg-white/10 hover:text-white"
            >
              WhatsApp Enquiries
            </a>
          )}
        </div>
      </nav>
      <AdminClient shareProjects={shareProjects} />
    </>
  );
}
