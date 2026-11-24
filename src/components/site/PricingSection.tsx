import { CircleCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui";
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
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-heading" className="font-display text-3xl font-semibold md:text-5xl">Shopify Growth Plans</h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">Complete Shopify & eCommerce solutions to build, optimize, and scale your business.</p>
        </Reveal>
        <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <article className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                p.featured ? "border-2 border-primary" : "border-border",
              )}>
                {p.featured && (
                  <span className="absolute right-0 top-0 rounded-bl-lg bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">Most Recommended</span>
                )}
                <h3 className={cn("font-display text-xl font-semibold", p.featured && "mt-3")}>{p.name}</h3>
                <p className="mt-1 text-sm text-primary/80">{p.description}</p>
                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold">{p.price}</span>
                  <span className="text-sm text-muted-foreground">one-time</span>
                </p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={cn(
                    "mt-8 block rounded-lg border py-2.5 text-center text-sm font-semibold transition-colors",
                    p.featured ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90" : "border-border bg-card hover:border-primary hover:text-primary",
                  )}
                >
                  Get Started
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
