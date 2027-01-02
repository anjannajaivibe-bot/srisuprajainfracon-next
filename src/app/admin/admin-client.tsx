"use client";
import { Phone, MessageCircle, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import CaptureHealth from "./CaptureHealth";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildProjectPackMessage, buildWhatsappUrl, type ShareProject } from "@/lib/admin-whatsapp";
import { formatLeadReceivedAt } from "@/lib/lead-received-at";

type Activity = {
  id: string;
  lead_id: string;
  activity: string;
  created_at: string;
};

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  project: string | null;
  message: string | null;
  source: string | null;
  status: string;
  notes: string | null;
  follow_up_date: string | null;
  assigned_to: string | null;
  duplicate_of: string | null;
  last_contacted_at: string | null;
  created_at: string;
  activities?: Activity[];
};

type NoteSaveState = "idle" | "saving" | "saved" | "error";

const statuses = [
  "New",
  "Contacted",
  "Site Visit Planned",
  "Follow-up",
  "Converted",
  "Not Interested",
];

const salesTeam = [
  "Anjanna",
  "Rodda Ranganath",
  "Rama Chary",
  "Rama Krishna Guntu",
  "Rama Krishna G",
  "Tirupati",
  "Nageshwara Rao",
  "Ravindra Pala",
  "Arja Vijay Kumar",
  "Munnur Ravinder",
  "Yalla Srikanth",
  "Ganesh",
];

const userMap: Record<string, string> = {
  "anjan@supraja.com": "Anjanna",
  "rodda.ranganath@supraja.com": "Rodda Ranganath",
  "rama.chary@supraja.com": "Rama Chary",
  "rama.krishna.guntu@supraja.com": "Rama Krishna Guntu",
  "rama.krishna.g@supraja.com": "Rama Krishna G",
  "tirupati@supraja.com": "Tirupati",
  "nageshwara.rao@supraja.com": "Nageshwara Rao",
  "ravindra.pala@supraja.com": "Ravindra Pala",
  "arja.vijay.kumar@supraja.com": "Arja Vijay Kumar",
  "munnur.ravinder@supraja.com": "Munnur Ravinder",
  "yalla.srikanth@supraja.com": "Yalla Srikanth",
  "ganesh@supraja.com": "Ganesh",
};

const projects = [
  "Channel Partner",
  "Contact Page",
  "General Enquiry",
  "Supraja IRIS",
  "Bridge County",
  "Sindhu Sarovar",
  "Subhash Meadows",
];

const whatsappTemplates = [
  {
    label: "Intro",
    text:
      "Hello, this is from Sri Supraja Infracon. Thank you for your enquiry. May I know which project you are interested in?",
  },
  {
    label: "Site Visit",
    text:
      "Thank you for your interest. We can arrange a site visit at your convenient time. Please confirm your preferred day and time.",
  },
  {
    label: "Follow-up",
    text:
      "Hello, following up on your enquiry with Sri Supraja Infracon. Please let us know if you need project details, pricing, or site visit support.",
  },
];

const PAGE_SIZE = 50;

export default function AdminClient({ shareProjects }: { shareProjects: ShareProject[] }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [assigneeFilter, setAssigneeFilter] = useState("All");
  const [openTimeline, setOpenTimeline] = useState<string | null>(null);
  const [userName, setUserName] = useState("User");
  const [userRole, setUserRole] = useState("sales");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [noteSaveState, setNoteSaveState] = useState<Record<string, NoteSaveState>>({});

  const [showMetrics, setShowMetrics] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(0);
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [timelineError, setTimelineError] = useState("");
  const [refreshVersion, setRefreshVersion] = useState(0);
  const activeFetch = useRef<AbortController | null>(null);
  const lastFetch = useRef(0);

  const fetchLeads = useCallback(async () => {
    activeFetch.current?.abort();
    const controller = new AbortController();
    activeFetch.current = controller;
    lastFetch.current = Date.now();
    try {
      const res = await fetch("/api/leads?view=summary", { cache: "no-store", signal: controller.signal });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.message || "Unable to refresh leads.");
      if (controller.signal.aborted) return;
      setLoadError("");
      setRefreshVersion(value => value + 1);
      {
        const nextLeads: Lead[] = data.leads || [];
        setLeads(nextLeads);
        setNoteDrafts((current) => {
          const next = { ...current };
          nextLeads.forEach((lead) => {
            if (!(lead.id in next)) {
              next[lead.id] = "";
            }
          });
          return next;
        });

        if (data.user?.email) {
          setUserName(userMap[data.user.email] || data.user.name || "User");
          setUserRole(data.user.isAdmin ? "admin" : data.user.role || "sales");
        }
      }
    } catch (error) {
      if (!controller.signal.aborted) setLoadError(error instanceof Error ? error.message : "Unable to load leads.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
      if (activeFetch.current === controller) activeFetch.current = null;
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void fetchLeads(), 0);
    // Avoid network requests in background tabs; refresh on return.
    const refreshOnVisibility = () => {
      if (!document.hidden && !activeFetch.current && Date.now() - lastFetch.current >= 60000) void fetchLeads();
    };
    document.addEventListener("visibilitychange", refreshOnVisibility);
    const interval = window.setInterval(() => {
      if (!document.hidden && !activeFetch.current && Date.now() - lastFetch.current >= 60000) void fetchLeads();
    }, 60000);
    return () => {
      window.clearTimeout(initialLoad);
      activeFetch.current?.abort();
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refreshOnVisibility);
    };
  }, [fetchLeads]);

  useEffect(() => {
    if (!openTimeline) return;
    const controller = new AbortController();
    void (async () => {
      try {
        const res = await fetch(`/api/leads?leadId=${encodeURIComponent(openTimeline)}`, { cache: "no-store", signal: controller.signal });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error("Unable to load activity history.");
        if (!controller.signal.aborted) { setActivities(data.activities || []); setTimelineError(""); }
      } catch {
        if (!controller.signal.aborted) setTimelineError("Unable to load activity history.");
      }
    })();
    return () => controller.abort();
  }, [openTimeline, refreshVersion]);

  const updateLead = async (
    id: string,
    updates: Partial<
      Pick<
        Lead,
        "status" | "notes" | "follow_up_date" | "assigned_to" | "last_contacted_at"
      >
    >
  ) => {
    const lead = leads.find((item) => item.id === id);
    if (!lead) return false;

    const updatedLead = { ...lead, ...updates };
    setLeads((current) =>
      current.map((item) => (item.id === id ? updatedLead : item))
    );

    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        status: updatedLead.status,
        notes: updatedLead.notes,
        follow_up_date: updatedLead.follow_up_date,
        assigned_to: updatedLead.assigned_to,
        last_contacted_at: updatedLead.last_contacted_at,
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      await fetchLeads();
      return false;
    }

    await fetchLeads();
    return true;
  };

  const saveNote = async (lead: Lead) => {
    const draft = (noteDrafts[lead.id] || "").trim();
    if (!draft) return;

    setNoteSaveState((current) => ({ ...current, [lead.id]: "saving" }));

    const timestamp = new Date().toLocaleString();
    const noteEntry = `[${timestamp}] ${userName}: ${draft}`;
    const combinedNotes = lead.notes ? `${lead.notes}\n${noteEntry}` : noteEntry;
    const saved = await updateLead(lead.id, { notes: combinedNotes });

    if (saved) {
      setNoteDrafts((current) => ({ ...current, [lead.id]: "" }));
      setNoteSaveState((current) => ({ ...current, [lead.id]: "saved" }));
      window.setTimeout(() => {
        setNoteSaveState((current) => ({ ...current, [lead.id]: "idle" }));
      }, 2500);
      return;
    }

    setNoteSaveState((current) => ({ ...current, [lead.id]: "error" }));
  };

  const markContacted = async (id: string, method: "Call" | "WhatsApp") => {
    const lead = leads.find((item) => item.id === id);
    if (!lead) return;

    const updatedLead = {
      ...lead,
      last_contacted_at: new Date().toISOString(),
      status: lead.status === "New" ? "Contacted" : lead.status,
    };

    setLeads((current) =>
      current.map((item) => (item.id === id ? updatedLead : item))
    );

    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          contact_method: method,
          contact_only: true,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error("Contact activity could not be saved.");
      await fetchLeads();
    } catch {
      await fetchLeads();
      setLoadError("Contact activity could not be confirmed. Please check the timeline before retrying.");
    }
  };

  // Let the anchor open synchronously; saving CRM activity must not delay WhatsApp or Call.
  const handleContactClick = (leadId: string, method: "Call" | "WhatsApp") => {
    void markContacted(leadId, method);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const searchText = `${lead.name} ${lead.phone} ${lead.email || ""} ${
        lead.project || ""
      } ${lead.assigned_to || ""}`.toLowerCase();

      return (
        searchText.includes(search.toLowerCase()) &&
        (statusFilter === "All" || lead.status === statusFilter) &&
        (projectFilter === "All" || lead.project === projectFilter) &&
        (assigneeFilter === "All" || lead.assigned_to === assigneeFilter)
      );
    });
  }, [leads, search, statusFilter, projectFilter, assigneeFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const visibleLeads = filteredLeads.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);

  const stats = useMemo(() => {
    const today = new Date();
    const todayKey = today.toISOString().slice(0, 10);
    const weekAgo = new Date();
    weekAgo.setDate(today.getDate() - 7);
    const monthAgo = new Date();
    monthAgo.setDate(today.getDate() - 30);

    return {
      total: leads.length,
      buyerLeads: leads.filter((lead) => lead.project !== "Channel Partner" && lead.source !== "channel-partner-form").length,
      partnerLeads: leads.filter((lead) => lead.project === "Channel Partner" || lead.source === "channel-partner-form").length,
      newWithoutContact: leads.filter((lead) => lead.status === "New" && !lead.last_contacted_at).length,
      today: leads.filter((lead) => lead.created_at.slice(0, 10) === todayKey).length,
      week: leads.filter((lead) => new Date(lead.created_at) >= weekAgo).length,
      month: leads.filter((lead) => new Date(lead.created_at) >= monthAgo).length,
      dueToday: leads.filter((lead) => lead.follow_up_date === todayKey).length,
      overdue: leads.filter(
        (lead) =>
          lead.follow_up_date &&
          lead.follow_up_date < todayKey &&
          lead.status !== "Converted" &&
          lead.status !== "Not Interested"
      ).length,
      converted: leads.filter((lead) => lead.status === "Converted").length,
      duplicate: leads.filter((lead) => lead.duplicate_of).length,
    };
  }, [leads]);

  const exportCSV = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Project",
      "Assigned To",
      "Status",
      "Follow Up Date",
      "Last Contacted",
      "Duplicate",
      "Notes",
      "Source",
      "Date",
    ];

    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.phone,
      lead.email || "",
      lead.project || "",
      lead.assigned_to || "",
      lead.status,
      lead.follow_up_date || "",
      lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleString() : "",
      lead.duplicate_of ? "Yes" : "No",
      lead.notes || "",
      lead.source || "",
      new Date(lead.created_at).toLocaleString(),
    ]);

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "supraja-leads.csv";
    link.click();
  };

  const logout = async () => {
    await fetch("/api/admin-logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  const getStatusClassName = (status: string) => {
    if (status === "New") return "border-blue-200 bg-blue-50 text-blue-700";
    if (status === "Contacted") return "border-orange-200 bg-orange-50 text-orange-700";
    if (status === "Site Visit Planned") return "border-purple-200 bg-purple-50 text-purple-700";
    if (status === "Follow-up") return "border-amber-200 bg-amber-50 text-amber-700";
    if (status === "Converted") return "border-green-200 bg-green-50 text-green-700";
    if (status === "Not Interested") return "border-red-200 bg-red-50 text-red-700";
    return "border-slate-200 bg-slate-50 text-slate-700";
  };

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-4 sm:px-6 xl:py-6">
      <div className="mx-auto w-full max-w-[1800px] xl:px-6 xl:py-8">
        <div className="mb-4 flex flex-col gap-3 xl:mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-3xl">Supraja Infracon CRM</h1>
            <p className="mt-1 text-sm text-slate-600">Lead Management Dashboard</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="min-w-0 flex-1 rounded-xl border border-[#C9A227]/30 bg-white px-3 py-2 shadow-sm sm:flex-none xl:px-5 xl:py-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">Welcome</p>
              <p className="font-semibold text-[#0B1633]">{userName}</p>
              <p className="text-xs font-medium capitalize text-[#C9A227]">{userRole}</p>
            </div>

            {userRole === "admin" && (
              <>
                <a href="/admin/clicks" className="hidden xl:block rounded-xl border border-[#C9A227]/50 bg-white px-5 py-3 text-center font-semibold text-[#0B1633]">
                  Website Clicks
                </a>
                <a href="/admin/whatsapp" className="hidden xl:block rounded-xl border border-green-300 bg-white px-5 py-3 text-center font-semibold text-green-800">WhatsApp Activity</a>
                <button onClick={exportCSV} className="min-h-11 rounded-xl bg-[#C9A227] px-3 py-2 text-sm font-semibold xl:px-5 xl:py-3 text-[#0B1633]">
                  Export CSV
                </button>
              </>
            )}

            <button onClick={logout} className="min-h-11 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold xl:px-5 xl:py-3 text-white">
              Logout
            </button>
          </div>
        </div>

        {loadError && (
          <div role="alert" className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900">
            <span><strong>CRM refresh failed.</strong> {loadError}. Previously loaded leads may be stale.</span>
            <button type="button" className="rounded-lg bg-red-900 px-4 py-2 font-semibold text-white" onClick={() => void fetchLeads()}>Retry</button>
          </div>
        )}

        <section className="mb-4" aria-label="Lead metrics">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-5 xl:gap-4">
            <Card title={userRole === "admin" ? "Total Leads" : "My Leads"} value={stats.total} />
            <Card title="New, No Contact Logged" value={stats.newWithoutContact} />
            <Card title="Due Today" value={stats.dueToday} />
            <Card title="Overdue" value={stats.overdue} />
            <div className={showMetrics ? "contents" : "hidden xl:contents"}>
              <Card title="Today" value={stats.today} />
              <Card title="7 Days" value={stats.week} />
              <Card title="30 Days" value={stats.month} />
              <Card title="Converted" value={stats.converted} />
              <Card title="Duplicates" value={stats.duplicate} />
              <Card title="Plot Buyer Leads" value={stats.buyerLeads} />
              <Card title="Channel Partners" value={stats.partnerLeads} />
            </div>
          </div>
          <button type="button" aria-expanded={showMetrics} onClick={() => setShowMetrics(!showMetrics)} className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border bg-white text-sm font-semibold text-slate-700 xl:hidden">
            {showMetrics ? "Fewer metrics" : "All metrics"} <ChevronDown size={16} className={showMetrics ? "rotate-180" : ""} />
          </button>
        </section>

        {(stats.dueToday > 0 || stats.overdue > 0) && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm xl:p-5 text-amber-900">
            <strong>Follow-up Alert:</strong> {stats.dueToday} due today and {stats.overdue} overdue.
          </div>
        )}

        {userRole === "admin" && <CaptureHealth />}
        <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 xl:mb-6 xl:p-5">
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            aria-label="Search leads by name, phone, email, project or assignee"
            placeholder="Search leads…"
            className="min-h-11 w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 text-base outline-none focus:border-[#C9A227]"
          />
            </div>
            <button type="button" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)} className="flex min-h-11 shrink-0 items-center gap-1 rounded-xl border border-slate-300 px-3 text-sm font-semibold xl:hidden"><SlidersHorizontal size={16} /> Filters{[statusFilter, projectFilter, assigneeFilter].filter(value => value !== "All").length > 0 ? " (" + [statusFilter, projectFilter, assigneeFilter].filter(value => value !== "All").length + ")" : ""}</button>
          </div>
          <div className={`mt-2 gap-2 sm:grid-cols-3 xl:grid-cols-4 ${showFilters ? "grid" : "hidden xl:grid"}`}>

          <select aria-label="Filter by status" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }} className="min-h-11 min-w-0 w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-[#C9A227]">
            <option value="All">All Statuses</option>
            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>

          <select aria-label="Filter by project" value={projectFilter} onChange={(e) => { setProjectFilter(e.target.value); setPage(0); }} className="min-h-11 min-w-0 w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-[#C9A227]">
            <option value="All">All Projects</option>
            {projects.map((project) => <option key={project} value={project}>{project}</option>)}
          </select>

          {userRole === "admin" && (
            <select aria-label="Filter by assignee" value={assigneeFilter} onChange={(e) => { setAssigneeFilter(e.target.value); setPage(0); }} className="min-h-11 min-w-0 w-full rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-[#C9A227]">
              <option value="All">All Assignees</option>
              {salesTeam.map((person) => <option key={person} value={person}>{person}</option>)}
            </select>
          )}
            <button type="button" onClick={() => { setSearch(""); setStatusFilter("All"); setProjectFilter("All"); setAssigneeFilter("All"); setPage(0); }} className="min-h-11 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700">Clear filters</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200 xl:rounded-3xl">
          <div className="flex items-center justify-between border-b p-3 xl:p-5">
            <h2 className="text-lg font-bold xl:text-xl">Lead Enquiries</h2>
            {!loading && <span className="text-sm text-slate-500">{filteredLeads.length} results</span>}
          </div>

          {loading ? (
            <div className="p-10 text-center">Loading...</div>
          ) : (
            <>
              <div className="grid gap-3 bg-slate-50 p-2 sm:grid-cols-2 xl:hidden">
                {visibleLeads.map((lead) => {
                  const whatsappUrl = buildWhatsappUrl(lead.phone, shareProjects.length === 2 ? buildProjectPackMessage(lead.name, shareProjects) : "Hello, this is from Sri Supraja Infracon. Thank you for your enquiry.");
                  const draft = noteDrafts[lead.id] || "";
                  const saveState = noteSaveState[lead.id] || "idle";
                  return (
                    <article key={lead.id} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="break-words text-base font-bold text-[#0B1633]">{lead.name}</h3>
                          <p className="mt-0.5 break-all text-sm font-medium text-slate-700">{lead.phone}</p>
                        </div>
                        {lead.duplicate_of && <span className="shrink-0 rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">Duplicate</span>}
                      </div>
                      <p className="mt-2 break-words text-sm font-semibold text-slate-700">{lead.project || "General"}</p>
                      <p className="break-words text-xs text-slate-500">Assigned to {lead.assigned_to || "Unassigned"}</p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <a href={`tel:${lead.phone}`} onClick={() => handleContactClick(lead.id, "Call")} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0B1633] px-2 text-sm font-semibold text-white"><Phone size={16} /> Call</a>
                        <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => handleContactClick(lead.id, "WhatsApp")} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-2 text-sm font-semibold text-white"><MessageCircle size={16} /> WhatsApp</a>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <label className="min-w-0 text-xs font-semibold text-slate-600">Status<select value={lead.status} onChange={(e) => updateLead(lead.id, { status: e.target.value })} className={`mt-1 block min-h-11 w-full min-w-0 rounded-lg border px-2 text-sm font-semibold ${getStatusClassName(lead.status)}`}>{statuses.map(status => <option key={status} value={status}>{status}</option>)}</select></label>
                        <label className="min-w-0 text-xs font-semibold text-slate-600">Follow-up<input type="date" value={lead.follow_up_date || ""} onChange={(e) => updateLead(lead.id, { follow_up_date: e.target.value || null })} className="mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-1 text-sm text-slate-800" /></label>
                      </div>
                      <details className="mt-3 border-t border-slate-100">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#0B1633]">Details, notes &amp; activity <ChevronDown size={16} /></summary>
                        <div className="space-y-3 pb-1">
                          <dl className="space-y-2 text-sm text-slate-600">
                            <div><dt className="text-xs font-semibold">Email</dt><dd className="break-all">{lead.email || "No email"}</dd></div>
                            {lead.source && <div><dt className="text-xs font-semibold">Source</dt><dd className="break-words">{lead.source}</dd></div>}
                            {lead.message && <div><dt className="text-xs font-semibold">Enquiry</dt><dd className="whitespace-pre-wrap break-words">{lead.message}</dd></div>}
                            <div><dt className="text-xs font-semibold">Received (IST)</dt><dd>{formatLeadReceivedAt(lead.created_at) || "-"}</dd></div>
                            <div><dt className="text-xs font-semibold">Last contact</dt><dd>{lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleString() : "Not logged"}</dd></div>
                          </dl>
                          {userRole === "admin" && <label className="block text-sm font-semibold">Assigned to<select value={lead.assigned_to || ""} onChange={e => updateLead(lead.id, { assigned_to: e.target.value || null })} className="mt-1 block min-h-11 w-full rounded-lg border border-slate-300 px-2 text-base"><option value="">Unassigned</option>{salesTeam.map(person => <option key={person} value={person}>{person}</option>)}</select></label>}
                          <div>
                            <h4 className="mb-2 text-sm font-semibold">Sales notes</h4>
                            {lead.notes && <div className="mb-2 max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{lead.notes}</div>}
                            <textarea aria-label="Add sales note" value={draft} onChange={e => { setNoteDrafts(current => ({...current, [lead.id]: e.target.value})); setNoteSaveState(current => ({...current, [lead.id]: "idle"})); }} placeholder="Add a new sales note" rows={3} className="w-full rounded-lg border border-slate-300 p-3 text-base" />
                            <div className="mt-2 flex items-center gap-3"><button type="button" disabled={saveState === "saving" || !draft.trim()} onClick={() => saveNote(lead)} className="min-h-11 rounded-lg bg-[#0B1633] px-4 text-sm font-semibold text-white disabled:opacity-45">{saveState === "saving" ? "Saving…" : "Save note"}</button><span role="status" className={`text-sm ${saveState === "error" ? "text-red-700" : "text-green-700"}`}>{saveState === "saved" ? "Saved" : saveState === "error" ? "Save failed" : ""}</span></div>
                          </div>
                          <div><h4 className="mb-2 text-sm font-semibold">WhatsApp templates</h4><div className="flex flex-wrap gap-2">{whatsappTemplates.map(template => <a key={template.label} href={buildWhatsappUrl(lead.phone, template.text)} target="_blank" rel="noreferrer" onClick={() => handleContactClick(lead.id, "WhatsApp")} className="flex min-h-11 items-center rounded-lg border border-green-200 bg-green-50 px-3 text-sm font-semibold text-green-800">{template.label}</a>)}</div></div>
                          <button type="button" aria-expanded={openTimeline === lead.id} onClick={() => { setActivities(null); setTimelineError(""); setOpenTimeline(openTimeline === lead.id ? null : lead.id); }} className="min-h-11 w-full rounded-lg border border-slate-300 text-sm font-semibold">{openTimeline === lead.id ? "Hide activity" : "View activity"}</button>
                          {openTimeline === lead.id && <div className="space-y-3 rounded-lg bg-slate-50 p-3 text-sm">{timelineError ? <p role="alert" className="text-red-700">{timelineError}</p> : activities === null ? <p>Loading activity…</p> : activities.length === 0 ? <p>No activity yet.</p> : activities.map(activity => <div key={activity.id}><p className="break-words font-medium">{activity.activity}</p><p className="text-xs text-slate-500">{new Date(activity.created_at).toLocaleString()}</p></div>)}</div>}
                        </div>
                      </details>
                    </article>
                  );
                })}
                {filteredLeads.length === 0 && <p className="p-8 text-center text-sm text-slate-500 sm:col-span-2">No leads available.</p>}
              </div>
              <div className="hidden max-h-[72vh] w-full overflow-auto xl:block">
              <table className="w-full min-w-[1800px]">
                <thead className="sticky top-0 z-20 bg-slate-100">
                  <tr>
                    <th className="p-4 text-left">Lead</th>
                    <th className="p-4 text-left">Project</th>
                    <th className="p-4 text-left">Assigned To</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Last Contact</th>
                    <th className="p-4 text-left">Follow-up</th>
                    <th className="p-4 text-left">Notes</th>
                    <th className="p-4 text-left">WhatsApp Templates</th>
                    <th className="sticky right-0 z-30 bg-slate-100 p-4 text-left">Actions</th>
                    <th className="p-4 text-left">Timeline</th>
                    <th className="p-4 text-left">Received (IST)</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleLeads.map((lead) => {
                    const callUrl = `tel:${lead.phone}`;
                    const whatsappUrl = buildWhatsappUrl(lead.phone, shareProjects.length === 2 ? buildProjectPackMessage(lead.name, shareProjects) : "Hello, this is from Sri Supraja Infracon. Thank you for your enquiry.");
                    const saveState = noteSaveState[lead.id] || "idle";
                    const receivedAt = formatLeadReceivedAt(lead.created_at);
                    const draft = noteDrafts[lead.id] || "";
                    const canSaveNote = draft.trim().length > 0;

                    return (
                      <tr key={lead.id} className="border-t align-top">
                        <td className="p-4">
                          <p className="font-bold text-slate-900">{lead.name}</p>
                          <p className="text-sm text-slate-600">{lead.phone}</p>
                          <p className="text-sm text-slate-500">{lead.email || "No email"}</p>
                          {lead.duplicate_of && <span className="mt-2 inline-block rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">Duplicate Lead</span>}
                          {lead.message && <p className="mt-2 max-w-xs text-sm text-slate-500">{lead.message}</p>}
                        </td>

                        <td className="p-4">{lead.project || "General"}</td>

                        <td className="p-4">
                          {userRole === "admin" ? (
                            <select
                              value={lead.assigned_to || ""}
                              onChange={(e) => updateLead(lead.id, { assigned_to: e.target.value || null })}
                              className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#C9A227]"
                            >
                              <option value="">Unassigned</option>
                              {salesTeam.map((person) => <option key={person} value={person}>{person}</option>)}
                            </select>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{lead.assigned_to || "Unassigned"}</span>
                          )}
                        </td>

                        <td className="p-4">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLead(lead.id, { status: e.target.value })}
                            className={`rounded-full border px-3 py-2 text-sm font-semibold outline-none ${getStatusClassName(lead.status)}`}
                          >
                            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                          </select>
                        </td>

                        <td className="p-4 text-sm text-slate-600">
                          {lead.last_contacted_at ? new Date(lead.last_contacted_at).toLocaleString() : "-"}
                        </td>

                        <td className="p-4">
                          <input
                            type="date"
                            value={lead.follow_up_date || ""}
                            onChange={(e) => updateLead(lead.id, { follow_up_date: e.target.value || null })}
                            className="rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#C9A227]"
                          />
                        </td>

                        <td className="p-4">
                          <div className="w-72">
                            {lead.notes && (
                              <div className="mb-2 max-h-28 overflow-y-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-2 text-xs text-slate-600">
                                {lead.notes}
                              </div>
                            )}
                            <textarea
                              value={draft}
                              onChange={(e) => {
                                const value = e.target.value;
                                setNoteDrafts((current) => ({ ...current, [lead.id]: value }));
                                setNoteSaveState((current) => ({ ...current, [lead.id]: "idle" }));
                              }}
                              placeholder="Add a new sales note"
                              rows={3}
                              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#C9A227]"
                            />
                            <div className="mt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => saveNote(lead)}
                                disabled={saveState === "saving" || !canSaveNote}
                                className="rounded-lg bg-[#0B1633] px-4 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
                              >
                                {saveState === "saving" ? "Saving..." : "Save Note"}
                              </button>
                              {saveState === "saved" && <span className="text-xs font-semibold text-green-700">Saved</span>}
                              {saveState === "error" && <span className="text-xs font-semibold text-red-700">Save failed</span>}
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="flex flex-col gap-2">
                            {whatsappTemplates.map((template) => {
                              const url = buildWhatsappUrl(lead.phone, template.text);
                              return (
                                <a
                                  key={template.label}
                                  href={url}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={() => handleContactClick(lead.id, "WhatsApp")}
                                  className="rounded-full bg-green-600 px-4 py-2 text-center text-xs font-semibold text-white"
                                >
                                  {template.label}
                                </a>
                              );
                            })}
                          </div>
                        </td>

                        <td className="sticky right-0 z-20 bg-white p-4">
                          <div className="flex flex-col gap-2">
                            <a href={callUrl} onClick={() => handleContactClick(lead.id, "Call")} className="rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white">
                              Call
                            </a>
                            <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => handleContactClick(lead.id, "WhatsApp")} className="rounded-full bg-green-600 px-4 py-2 text-center text-sm font-semibold text-white">
                              WhatsApp
                            </a>
                          </div>
                        </td>

                        <td className="p-4">
                          <button
                            onClick={() => { setActivities(null); setTimelineError(""); setOpenTimeline(openTimeline === lead.id ? null : lead.id); }}
                            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
                          >
                            View
                          </button>

                          {openTimeline === lead.id && (
                            <div className="mt-3 w-64 rounded-2xl border border-slate-200 bg-white p-3 shadow">
                              {timelineError ? (
                                <p role="alert" className="text-sm text-red-700">{timelineError}</p>
                              ) : activities === null ? (
                                <p className="text-sm text-slate-500">Loading activity…</p>
                              ) : activities.length === 0 ? (
                                <p className="text-sm text-slate-500">No activity yet.</p>
                              ) : (
                                <div className="space-y-3">
                                  {activities.map((activity) => (
                                    <div key={activity.id}>
                                      <p className="text-sm font-medium text-slate-800">{activity.activity}</p>
                                      <p className="text-xs text-slate-500">{new Date(activity.created_at).toLocaleString()}</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </td>

                        <td className="p-4 text-sm text-slate-500">
                          {receivedAt ? <time dateTime={lead.created_at}>{receivedAt}</time> : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredLeads.length === 0 && <div className="p-10 text-center text-slate-500">No leads available.</div>}
            </div>
            </>
          )}
          {!loading && filteredLeads.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t p-4 text-sm">
              <span>Showing {currentPage * PAGE_SIZE + 1}–{Math.min((currentPage + 1) * PAGE_SIZE, filteredLeads.length)} of {filteredLeads.length} leads</span>
              <div className="flex items-center gap-3">
                <button type="button" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)} className="min-h-11 rounded-lg border px-3 py-2 disabled:opacity-40">Previous</button>
                <span>Page {currentPage + 1} of {pageCount}</span>
                <button type="button" disabled={currentPage + 1 >= pageCount} onClick={() => setPage(currentPage + 1)} className="min-h-11 rounded-lg border px-3 py-2 disabled:opacity-40">Next</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm xl:rounded-3xl xl:p-5">
      <p className="text-xs font-medium text-slate-600 sm:text-sm">{title}</p>
      <h3 className="mt-1 text-2xl font-bold tabular-nums text-slate-900 xl:mt-2 xl:text-3xl">{value}</h3>
    </div>
  );
}
