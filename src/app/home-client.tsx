import ContactForm from "./contact-us/ContactForm";
import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";
const ProjectTestimonials = dynamic(() => import("@/components/project/ProjectTestimonials"));
const LemonTreeProgress = dynamic(() => import("@/components/project/LemonTreeProgress"));

export default function HomeClient() {
  return (
    <main>
      <HeroSection />
      <section aria-label="Plot enquiry" className="mx-auto max-w-4xl px-4 py-8">
        <ContactForm compact source="home-inline" formId="home-inline" eyebrow="Plot enquiry" title="Request plot availability near Hyderabad" buttonLabel="Request a Callback" />
      </section>
      <ProjectsSection />
      <LemonTreeProgress compact />
      <WhyChooseUs />
      <ProjectTestimonials />
      <FAQSection />
      <CTASection />
    </main>
  );
}
