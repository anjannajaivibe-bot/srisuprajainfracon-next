import styles from "./Iris.module.css";
import SmartImage from "@/components/shared/SmartImage";

const amenityImages: Record<string, { src: string; alt: string; caption: string }> = {
  "Destination Wedding & Convention Centre": { src: "/projects/supraja-iris/gallery/supraja-iris-gallery-5.webp", alt: "Supraja IRIS destination wedding and convention venue concept", caption: "Planned venue concept" },
  "Lemon Tree Resort | Luxury Accommodation": { src: "/projects/supraja-iris/gallery/supraja-iris-gallery-3.webp", alt: "Supraja IRIS Water Villas and premium resort accommodation concept", caption: "Proposed accommodation concept" },
  "Water Theme & Amusement Park": { src: "/projects/supraja-iris/gallery/supraja-iris-gallery-6.webp", alt: "Planned water theme park and amusement attractions at Supraja IRIS", caption: "Planned recreation concept" },
  "Go-Karting": { src: "/projects/supraja-iris/gallery/supraja-iris-gallery-7.webp", alt: "Proposed Go-Karting attraction at Supraja IRIS", caption: "Planned go-karting concept" },
};

const amenityGroups = [
  {
    "title": "Destination Wedding & Convention Centre",
    "status": "Planned",
    "items": [
      "Convention Centre",
      "Banquet Hall",
      "Waiting Lounge",
      "Raised Activity Lawn"
    ]
  },
  {
    "title": "Lemon Tree Resort | Luxury Accommodation",
    "status": "Resort and Water Villas under construction; other facilities planned",
    "items": [
      "5-acre Resort Area",
      "Water Villas",
      "Premium Villas",
      "Luxury Rooms"
    ]
  },
  {
    "title": "Corporate & Business Facilities",
    "status": "Planned resort amenities",
    "items": [
      "Co-Working Space",
      "Board Rooms",
      "Meeting Rooms"
    ]
  },
  {
    "title": "Wellness, Leisure & Dining",
    "status": "Planned resort amenities",
    "items": [
      "Fitness Centre",
      "SPA & Ayurvedic Therapy",
      "Swimming Pool",
      "Poolside Deck",
      "Restaurants",
      "Café Bar",
      "Elderly Park",
      "Culinary Workshops",
      "Pottery"
    ]
  },
  {
    "title": "Water Theme & Amusement Park",
    "status": "Planned attractions",
    "items": [
      "Water Slides",
      "Wave Pool",
      "Octopus Rain Dance",
      "Aqua Cage",
      "Aqua Twister",
      "Kids Splash Bowl",
      "Splash Cone",
      "Aqua Flower",
      "Rainbow Shower",
      "Crazy Cruise High Speed",
      "Funnel Slides",
      "Multi-lane Slides",
      "Whirl Slides",
      "Amusement Park"
    ]
  },
  {
    "title": "Go-Karting",
    "status": "Planned go-karting track",
    "items": [
      "The thrill of cornering",
      "Friendly competition"
    ]
  },
  {
    "title": "Community Infrastructure & Landscaping",
    "status": "Brochure-listed layout features; completion varies",
    "items": [
      "24-hour Security",
      "Protected Community Boundaries",
      "80, 60, 40 & 33 ft Blacktop Roads",
      "Underground Electricity with Street Lighting",
      "Water Connection to Each Plot",
      "Underground Drainage",
      "Underground Sewerage with Septic Tank",
      "Children's Play Area",
      "Exotic Fruit Plants from Across the World",
      "Grand Entrance Arch",
      "Landscaped Parks",
      "Lush Green Avenue Plantation",
      "Jogging Track",
      "Overhead Water Tank",
      "Footpaths with Kerb Stones",
      "Underground Sump",
      "Rainwater Harvesting Pits"
    ]
  },
  {
    "title": "Plot Ownership & Purchase Assistance",
    "status": "Subject to plot-specific documents, eligibility and applicable terms",
    "items": [
      "100% Vastu Layout Planning",
      "Clear Title Documentation",
      "DTCP & RERA Phase-Specific Records",
      "Spot Registration Assistance",
      "Bank Loan Assistance"
    ]
  }
];

export default function SuprajaIrisAmenities() {
  return (
    <section id="supraja-iris-amenities" aria-labelledby="iris-amenities-heading" className="bg-[#FAF9F6] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#987737]">The Supraja IRIS Lifestyle</p>
        <h2 id="iris-amenities-heading" className="max-w-4xl font-display text-4xl font-semibold leading-tight text-[#10233A] md:text-6xl">A Destination for Weddings, Holidays, Recreation &amp; Everyday Living</h2>
        <p className="mt-6 max-w-4xl text-base leading-8 text-[#475569]">The Supraja IRIS master plan brings together resort-inspired plots, the 5-acre Lemon Tree Resort, Water Villas, a planned Destination Wedding &amp; Convention Centre, Water Theme Park, Amusement Park and Go-Karting. Explore the complete brochure-listed facilities and wider project vision below.</p>
        <div className={styles.chapters}>
          {amenityGroups.map((group) => (
            <article key={group.title} className={amenityImages[group.title] ? styles.feature : styles.list}>
              {amenityImages[group.title] && <figure className="mb-5"><SmartImage src={amenityImages[group.title].src} alt={amenityImages[group.title].alt} wrapperClassName="aspect-[16/10] rounded-md" sizes="(max-width: 767px) 100vw, 50vw" /><figcaption className="mt-2 text-xs text-[#475569]">{amenityImages[group.title].caption}</figcaption></figure>}
              <div>
              <h3 className="font-display text-2xl font-semibold leading-tight text-[#10233A]">{group.title}</h3>
              <p className="mt-2 text-xs font-semibold leading-5 text-[#815F2C]">{group.status}</p>
              <ul className="mt-5 grid gap-x-6 gap-y-3 text-sm leading-6 text-[#475569] sm:grid-cols-2">
                {group.items.map((item) => <li key={item} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A98240]" /><span>{item}</span></li>)}
              </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-5xl text-sm leading-6 text-[#475569]">Facilities are described according to the project brochure and wider development vision. Lemon Tree Resort and Water Villas are under construction; the other resort attractions are planned unless separately confirmed. The brochure is conceptual and specifications may change. Access, membership, registration and financing are subject to applicable terms.</p>
      </div>
    </section>
  );
}
