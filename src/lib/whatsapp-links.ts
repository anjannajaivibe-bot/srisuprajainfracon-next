/** Buyer enquiries are prefilled only. A wa.me click cannot reveal the sender or confirm a message. */
export const BUYER_WHATSAPP_URL = "https://wa.me/919052996161?text=Hi%2C%20May%20I%20know%20more%20details%20about%20the%20project%3F";

export function projectWhatsapp(path: string) {
  const slug = path.split("/").filter(Boolean).pop();
  const messages: Record<string,string> = {
    "bridge-county": "Please share Bridge County plot availability, upfront payment and the full EMI schedule.",
    "supraja-iris-resort-plots": "Please share Supraja IRIS plot availability and site visit timings.",
    "sindhu-sarovar": "Please share Sindhu Sarovar plot availability and site visit timings.",
    "subhash-meadows": "Please share Subhash Meadows plot availability and site visit timings.",
  };
  return slug && Object.hasOwn(messages,slug) ? "https://wa.me/919052996161?text="+encodeURIComponent(messages[slug]) : BUYER_WHATSAPP_URL;
}
