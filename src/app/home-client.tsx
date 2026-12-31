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
    <main className="supraja-home">
      <style>{`
.supraja-home { --home-navy:#091827; --home-gold:#cba45e; --home-ivory:#f7f4ed; background:var(--home-ivory); }
.supraja-home > section:first-child > div:first-child { justify-content:center; padding-top:clamp(90px,12vh,150px); padding-bottom:clamp(90px,12vh,150px); }
.supraja-home > section:first-child h1 { max-width:1000px; text-wrap:balance; }
.supraja-home > section:first-child h1 span { white-space:normal; }
.supraja-home > section:first-child h1 em { color:#f4d28e; }
.supraja-home > section:first-child > div:first-child > div:last-child { position:absolute; bottom:20px; left:6%; right:6%; margin:0; }
.supraja-home > section:first-child > div:first-child a { transition:background-color .25s,color .25s,transform .25s; }
.supraja-home > section:first-child > div:first-child a:hover { transform:translateY(-3px); }
.supraja-home > section:first-child > div:nth-last-child(2) { background:var(--home-ivory); padding-block:clamp(28px,4vw,50px); }
.supraja-home > section[aria-label="Plot enquiry"] { max-width:1240px; padding:clamp(24px,4vw,48px) 24px; }
.supraja-home #home-inline { border-radius:12px; border-top:3px solid var(--home-gold); box-shadow:0 15px 50px #09182712; padding:clamp(20px,3vw,40px); }
.supraja-home #home-inline input,.supraja-home #home-inline textarea { border-radius:6px; background:#fbfaf7; }
.supraja-home #home-inline button[type="submit"] { background:#cba45e; color:#091827; border-radius:6px; min-height:48px; }
.supraja-home .home-projects > section { background:var(--home-ivory); padding-block:clamp(48px,6vw,88px); }
.supraja-home .home-projects > section > div:first-child > div { margin-bottom:clamp(24px,4vw,52px); }
.supraja-home .home-projects article { background:transparent; padding:12px clamp(16px,4vw,60px); margin:0 auto 24px; max-width:1400px; }
.supraja-home .home-projects article > div:first-child { inset-block:12px; border-radius:12px; }
.supraja-home .home-projects article > div:last-child { min-height:0; padding-block:28px; }
.supraja-home .home-projects article > div:last-child > div:first-child { border-radius:12px; border-top:2px solid var(--home-gold); box-shadow:0 16px 45px #09182712; }
.supraja-home .home-projects article h3 { text-wrap:balance; }
.supraja-home .home-projects article a { transition:color .25s,background-color .25s,box-shadow .25s; }
.supraja-home .home-projects article a:hover { text-decoration-thickness:2px; }
.supraja-home #construction-progress { background:var(--home-navy); padding-block:clamp(36px,5vw,76px); }
.supraja-home #construction-progress h2 { text-wrap:balance; }
.supraja-home .home-trust > section,.supraja-home .home-buyers > section,.supraja-home .home-faq > section { padding-block:clamp(48px,6vw,88px); background:var(--home-ivory); }
.supraja-home .home-trust > section > div:last-child > div:first-child { margin-bottom:32px; }
.supraja-home .home-trust > section > div:last-child > div:nth-child(2) { background:var(--home-navy); border-color:#ffffff25; margin-bottom:28px; }
.supraja-home .home-trust > section > div:last-child > div:nth-child(2) > div { border-color:#ffffff25; }
.supraja-home .home-trust > section > div:last-child > div:nth-child(2) p { color:#fff; }
.supraja-home .home-trust > section > div:last-child > div:nth-child(2) p:nth-child(2) { color:#f4d28e; }
.supraja-home .home-trust > section > div:last-child > div:last-child { background:white; }
.supraja-home .home-buyers article { border-radius:12px; border-top:2px solid var(--home-gold); }
.supraja-home .home-faq details { border-radius:8px; }
.supraja-home .home-faq details[open] { box-shadow:0 8px 28px #09182709; }
.supraja-home .home-cta > section { background:linear-gradient(120deg,#091827,#17354c); padding-block:clamp(48px,7vw,100px); }
.supraja-home .home-cta > section > div { display:grid; grid-template-columns:minmax(0,1fr); gap:16px; max-width:1240px; }
.supraja-home .home-cta h2 { max-width:920px; text-wrap:balance; }
.supraja-home .home-cta nav a,.supraja-home .home-cta a { text-underline-offset:5px; }
@media (min-width:1024px) {
 .supraja-home .home-projects article { min-height:440px; }
 .supraja-home .home-projects article > div:last-child { min-height:440px; }
 .supraja-home .home-projects article > div:first-child { width:52%; }
 .supraja-home .home-cta > section > div { grid-template-columns:1.15fr 1fr; column-gap:64px; }
 .supraja-home .home-cta > section > div > p:first-child { grid-column:1/-1; }
 .supraja-home .home-cta h2 { grid-row:2/4; }
}
@media (max-width:700px) {
 .supraja-home > section:first-child > div:first-child { min-height: max(620px,85svh); padding-top:110px; padding-bottom:135px; }
 .supraja-home > section:first-child > div:first-child > div:last-child { bottom:100px; justify-content:flex-start; }
 .supraja-home .home-projects article > div:last-child { padding:12px 0; }
 .supraja-home .home-projects article > div:last-child > div:first-child { padding:24px; }
}
@media (prefers-reduced-motion:no-preference) {
 @keyframes supraja-home-rise { from { transform:translateY(14px); } to { transform:translateY(0); } }
 .supraja-home > section:first-child h1 { animation:supraja-home-rise .8s ease-out both; }
 @supports (animation-timeline:view()) {
  .supraja-home .home-projects article > div:last-child > div:first-child,
  .supraja-home .home-trust h2,.supraja-home .home-faq h2,.supraja-home .home-cta h2 {
   animation:supraja-home-rise linear both; animation-timeline:view(); animation-range:entry 0% entry 70%;
  }
 }
}
@media (prefers-reduced-motion:reduce) {
 .supraja-home *, .supraja-home *::before, .supraja-home *::after { animation-duration:0.01ms !important; transition-duration:0.01ms !important; scroll-behavior:auto !important; }
}
`}</style>
      <HeroSection />
      <section aria-label="Plot enquiry" className="mx-auto max-w-4xl px-4 py-8">
        <ContactForm compact source="home-inline" formId="home-inline" eyebrow="Plot enquiry" title="Request plot availability near Hyderabad" buttonLabel="Request a Callback" />
      </section>
      <div className="home-projects"><ProjectsSection /></div>
      <LemonTreeProgress compact />
      <div className="home-trust"><WhyChooseUs /></div>
      <div className="home-buyers"><ProjectTestimonials /></div>
      <div className="home-faq"><FAQSection /></div>
      <div className="home-cta"><CTASection /></div>
    </main>
  );
}
