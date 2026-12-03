import type { StaticImageData } from "next/image";
import irisImage from "@/assets/project-iris.webp";
import bridgeImage from "@/assets/project-bridge.webp";
import sindhuImage from "@/assets/project-sindhu.webp";
import SubhashImage from "@/assets/project-meadows.webp";

export type ProjectStatus =
  | "Ongoing"
  | "Ready for Sale"
  | "Sales Open"
  | "Limited Plots Available";

export type Project = {
  id: string;
  slug: string;
  title: string;
  location: string;
  status: ProjectStatus;
  approvalType: string;
  dtcpNo?: string;
  reraNo?: string;
  shortDescription: string;
  image: string | StaticImageData;
  imageAlt: string;
  highlights: string[];
  link: string;

  brochure?: string;
  availabilityMapUrl?: string;
};

export const projects: Project[] = [
  {
    id: "supraja-iris",
    slug: "supraja-iris-resort-plots",
    title: "Supraja IRIS Resort Plots",
    location: "Kamkole",
    status: "Sales Open",
    approvalType: "DTCP / TG RERA Records Available",
    dtcpNo: "TLP No. 155/2024/H",
    reraNo: "P02100009249",

    shortDescription:
      "Own resort-inspired open plots at Supraja IRIS, an approximately 350-acre master-planned destination with around 4,000 units, adjacent to Woxsen University and abutting NH-65 (Mumbai Highway) in the RRR & NIMZ growth corridor. Lemon Tree Resort and Water Villas are under construction, with a Destination Wedding & Convention Centre, Water Theme Park, Amusement Park and Go-Karting planned.",

    image: irisImage,

    imageAlt:
      "Supraja IRIS Resort Plots at Kamkole adjacent to Woxsen University with Lemon Tree Resort under construction",

    highlights: [
      "Adjacent to Woxsen University",
      "RRR & NIMZ Growth Corridor",
      "Sales Open",
      "Approx. 350 Acres | Approx. 4,000 Units",
      "Lemon Tree Resort under construction",
      "Destination Wedding & Convention Centre Planned",
      "Water & Amusement Theme Parks Planned",
      "Go-Karting planned",
      "Water Villas under construction",
      "Adjacent to Woxsen University | Abutting NH-65 (Mumbai Highway)",
    ],

    link: "/projects/supraja-iris-resort-plots",

    brochure: "/brochures/supraja-iris-brochure.pdf",

    availabilityMapUrl:
      "https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/4",
  },

  {
    id: "bridge-county",
    slug: "bridge-county",
    title: "Bridge County",
    location: "Kamkole",
    status: "Sales Open",
    approvalType: "DTCP / TG RERA Records Available",
    dtcpNo: "TLP No. 160/2024/H",
    reraNo: "P01100009141",

    shortDescription:
      "Own your plot in Bridge County, a 15-acre enclave with 211 plots within the NH-65-abutting Supraja IRIS mega project, adjacent to Woxsen University. Explore the 0% interest Easy EMI plan starting from ₹25,000 per month, with upfront and periodic additional payments. Terms apply.",

    image: bridgeImage,

    imageAlt:
      "Bridge County plotted layout at Kamkole adjacent to Woxsen University",

    highlights: [
      "0% Interest Easy EMI*",
      "EMI from ₹25,000/Month*",
      "36-Month Payment Plan*",
      "Sales Open",
      "15-acre plotted layout",
      "211 well-planned open plots",
      "Adjacent to Woxsen University | Within NH-65-Abutting Supraja IRIS",
      "Near NIMZ Zaheerabad corridor",
    ],

    link: "/projects/bridge-county",

    brochure: "/brochures/bridge-county-brochure.pdf",

    availabilityMapUrl:
      "https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/2",
  },

  {
    id: "sindhu-sarovar",
    slug: "sindhu-sarovar",
    title: "Sindhu Sarovar",
    location: "Mominpet",
    status: "Sales Open",
    approvalType: "DTCP / TG RERA Records Available",
    dtcpNo: "TLP No. 154/2021/H, 233/2021/H",
    reraNo: "P02100009951",

    shortDescription:
      "Find your ideal open plot at Mominpet, with sizes from 150 to 569 sq. yards, 100 ft road connectivity and a layout designed around wide internal roads, gated community infrastructure and landscaped parks.",

    image: sindhuImage,

    imageAlt:
      "Sindhu Sarovar plotted development at Mominpet with documented project records",

    highlights: [
      "100% Vastu Plots",
      "Sales Open Now",
      "Plot sizes from 150 to 569 sq. yards",
      "Gated community with compound wall",
      "100 feet road connectivity",
      "Landscaped parks and open spaces",
    ],

    link: "/projects/sindhu-sarovar",

    brochure: "/brochures/sindhu-sarovar-brochure.pdf",

    availabilityMapUrl:
      "https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/1",
  },

  {
    id: "subhash-meadows",
    slug: "subhash-meadows",
    title: "Subhash Meadows",
    location: "Indrakaran",
    status: "Sales Open",
    approvalType: "Open Plots with Planned Layout Infrastructure",

    shortDescription:
      "Affordable open plots at Indrakaran with planned black top roads, drainage, parks, avenue plantation and quick connectivity to ORR, IIT Hyderabad, ICRISAT and BHEL.",

    image: SubhashImage,

    imageAlt:
      "Subhash Meadows affordable open plots at Indrakaran near ORR and IIT Hyderabad",

    highlights: [
      "Affordable open plots at Indrakaran",
      "Planned Community Infrastructure",
      "40, 33 & 30 Ft Roads",
      "100% Vastu Plots",
      "5 minutes to Outer Ring Road",
      "15 minutes to IIT Hyderabad",
      "Underground Drainage",
      "Avenue Plantation",
      "Electricity & Street Lighting",
      "Parks & Open Spaces",
    ],

    link: "/projects/subhash-meadows",

    brochure: "/brochures/subhash-meadows-brochure.pdf",

    availabilityMapUrl:
      "https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/7",
  },
];
