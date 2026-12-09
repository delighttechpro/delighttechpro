import { createFileRoute } from "@tanstack/react-router";
import { Cta, CtaBand, PageHero, Reveal, SectionHead, seo } from "@/components/site/ui";
import { CALENDLY_URL, CalendlyEmbed } from "@/components/site/CalendlyEmbed";
import founderPortrait from "@/assets/samuel-arise-headshot.png.asset.json";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => seo("About DelighTech Pro — Shopify & eCommerce Growth Partner", "DelighTech Pro exists to help businesses turn eCommerce into a stronger growth engine.", "/about"),
  component: Page,
});

const blocks = [
  ["Mission", "Help businesses turn eCommerce into a stronger, more reliable growth engine."],
  ["Philosophy", "A store is a business system, not a brochure. Design, technology and marketing should be built together."],
  ["Approach", "Strategy first, then execution — measured against outcomes, not deliverables."],
  ["Capabilities", "Shopify development, eCommerce engineering, CRO, digital marketing and growth strategy."],
];

function Page() {
  return (
    <>
      <PageHero eyebrow="About" title="6+ years. One focus: your growth." intro="DelightTech Pro brings over 6 years of hands-on Shopify and eCommerce experience, delivering tangible results through connected development, conversion optimization and marketing." >
        <Cta to="/contact">Book a Consultation</Cta>
      </PageHero>
      <section className="container-site grid gap-6 py-12 md:grid-cols-2">
        {blocks.map(([t, d], i) => (
          <Reveal key={t} delay={i * 60} className="rounded-[2rem] bg-card p-10">
            <p className="eyebrow text-muted-foreground">{t}</p>
            <p className="mt-8 font-display text-2xl font-medium leading-snug md:text-3xl">{d}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-site pb-12">
        <SectionHead eyebrow="Our focus" title="Built around the eCommerce journey." intro="DelightTech Pro is an end-to-end Shopify and eCommerce growth partner. Our work connects strategy, store development, launch, optimization, marketing and scaling rather than treating each as a separate project." />
        <Reveal className="mt-10 space-y-6 text-lg text-muted-foreground">
          <p>For new founders, that means shaping the store around the offer, the customer and the buying journey before launch. For existing Shopify businesses, it means looking at design, usability, traffic and conversion together to identify what needs attention.</p>
          <p>For growing brands, the focus shifts to a store and marketing system that can support the next stage: clear product storytelling, a smoother mobile experience, connected acquisition and retention, and decisions informed by performance.</p>
          <div className="flex flex-wrap gap-3">
            <Cta to="/process" variant="ghost">See Our Process</Cta>
            <Cta to="/work" variant="ghost">Explore Our Portfolio</Cta>
          </div>
        </Reveal>
      </section>
      <FounderStory />
      <BookingSection />
      <CtaBand />
    </>
  );
}

function FounderStory() {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className="md:col-span-4">
          <img
            src={`https://delighttechpro.lovable.app${founderPortrait.url}`}
            alt="Samuel Arise, Founder and CEO of DelightTech Pro"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </Reveal>
        <article className="md:col-span-8">
          <Reveal>
            <p className="eyebrow text-muted-foreground">From the founder</p>
            <h2 className="mt-5 text-4xl font-semibold md:text-5xl">The Story Behind DelightTech Pro</h2>
            <p className="mt-4 font-medium text-foreground">A message from Samuel Arise, Founder &amp; CEO</p>
          </Reveal>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>Every business starts somewhere. Sometimes, it begins with an idea. Sometimes, it begins with a problem that keeps showing up, a challenge that people struggle to overcome, or simply the realization that something could be done better.</p>
            <p>For me, it was about looking at the eCommerce world and realizing that having an online store was only the beginning.</p>
            <p>I came across the bigger picture of what store owners were dealing with. Building a beautiful Shopify store was one thing, but getting people to notice it, trust it, make a purchase, and eventually become returning customers was an entirely different challenge.</p>
            <p>A store could have great products and a beautiful design, yet still struggle to generate sales. Some business owners were trying different marketing strategies, working with different service providers, and investing in solutions without having everything work together.</p>
            <p>I began to see that businesses didn&apos;t just need someone to build their websites. They needed people who understood the entire journey behind running and growing an online business.</p>
            <p>That was the thinking behind DelightTech Pro.</p>
            <p>I wanted to build something that brought the important pieces together: eCommerce development, Shopify store design, conversion optimization, SEO, and digital marketing. Not just to deliver services, but to help business owners make better decisions, create stronger customer experiences, and build stores with a clearer path towards growth.</p>
            <p>Today, DelightTech Pro represents that commitment.</p>
            <p>I believe every serious business deserves more than a website that simply looks good. It deserves a digital experience that communicates value, earns trust, and gives customers a reason to take action.</p>
            <p>And that&apos;s what we&apos;re here to work towards.</p>
            <p className="font-display text-xl font-medium text-foreground md:text-2xl">We&apos;re not here just to build online stores. We&apos;re here to help build the businesses behind them.</p>
            <p className="pt-2 text-sm font-medium text-foreground">— Samuel Arise<br />Founder &amp; CEO, DelightTech Pro</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="container-site py-12 md:py-16">
      <SectionHead eyebrow="Book a session" title="Book a Session with Us." intro="Pick a time that suits you and we'll talk through your store, what's holding it back and what to do next — no obligation." />
      <Reveal className="mt-10 overflow-hidden rounded-[2rem] bg-card p-4 md:p-6">
        <div className="h-[640px] w-full md:h-[720px]">
          <CalendlyEmbed />
        </div>
        <p className="px-2 pb-1 pt-4 text-sm text-muted-foreground">
          Calendar not loading?{" "}
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline">Open the booking page</a>.
        </p>
      </Reveal>
    </section>
  );
}
