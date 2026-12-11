const projectLabels = new Map([
  ["supraja-iris-resort-plots", "Supraja IRIS"],
  ["bridge-county", "Bridge County"],
  ["sindhu-sarovar", "Sindhu Sarovar"],
  ["subhash-meadows", "Subhash Meadows"],
]);

type EnquiryIntent = "site-visit" | "project-enquiry";

export function readEnquiryContext(params: URLSearchParams) {
  const projects = params.getAll("project");
  const intents = params.getAll("intent");
  const rawIntent = intents.length === 1 ? intents[0] : "";
  const intent = rawIntent === "site-visit" || rawIntent === "project-enquiry" ? rawIntent : "";
  return {
    project: projects.length === 1 ? projectLabels.get(projects[0]) ?? "" : "",
    intent,
  };
}

export function enquiryContactHref(intent: EnquiryIntent, project?: string) {
  const params = new URLSearchParams({ intent });
  if (project && projectLabels.has(project)) params.set("project", project);
  return `/contact-us?${params.toString()}`;
}
