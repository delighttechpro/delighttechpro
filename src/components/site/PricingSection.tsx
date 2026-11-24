import { Check } from "lucide-react";
import { Cta, Reveal, SectionHead } from "./ui";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter", price: "$299",
    description: "Perfect for new businesses looking to launch a professional Shopify store.",
    features: ["Shopify store setup and configuration", "Premium theme installation", "Homepage design and customization", "Up to 25 product uploads", "Mobile optimization (responsive design)", "Basic SEO optimization", "Essential apps integration", "Payment and shipping setup", "Trust badges and social media integration", "2 rounds of revisions", "7-day delivery and standard support"],
  },
  {
    name: "Growth", price: "$499", featured: true,
    description: "Designed for businesses ready to improve their store, customer experience, and sales.",
    features: ["Everything in Starter", "Custom Shopify store design", "Up to 50 product uploads", "Product and collection page optimization", "Conversion-focused store layout (CRO)", "Upsell and cross-sell integration", "Email capture and newsletter integration", "Abandoned cart recovery setup", "Analytics setup (Google Analytics) and Meta Pixel", "3 rounds of revisions", "10-day delivery and priority support"],
  },
  {
    name: "Premium", price: "$1,099",
    description: "A complete eCommerce solution for established brands ready to scale and compete.",
    features: ["Everything in Growth", "Custom collection page layouts", "Advanced conversion rate optimization", "Full store performance audit", "Advanced upsell and cross-sell strategy", "Product bundle and volume discount setup", "Email marketing automation", "Welcome email sequence", "Abandoned cart email sequence", "Post-purchase email sequence", "Customer retention strategy", "Loyalty and rewards integration", "Advanced SEO and keyword optimization", "Blog setup and content structure", "Facebook and Instagram shop integration", "Google Merchant Center integration", "Advertising pixel and tracking setup", "Advanced analytics and reporting setup", "Promotional banner and campaign setup", "Website speed and performance audit", "Checkout experience optimization (within Shopify's available capabilities)", "Priority support for 30 days", "5 rounds of revisions", "14-day delivery"],
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="border-t border-border bg-secondary/40 py-12 md:py-16" aria-labelledby="pricing-heading">
      <div className="container-site">
        <SectionHead eyebrow="Pricing" title={<span id="pricing-heading">Shopify Growth Plans</span>} />
        <Reveal><p className="mt-4 max-w-2xl text-lg text-muted-foreground">Complete Shopify & eCommerce solutions to build, optimize, and scale your business.</p></Reveal>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <article className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                p.featured ? "border-primary ring-2 ring-primary lg:-mt-3" : "border-border",
              )}>
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">Most Recommended</span>
                )}
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                <p className="mt-4 font-display text-5xl font-semibold">{p.price}</p>
                <p className="mt-4 text-sm text-muted-foreground">{p.description}</p>
                <ul className="mt-6 space-y-3 border-t border-border pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8"><Cta to="/contact" variant={p.featured ? "primary" : "ghost"}>Get Started</Cta></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
