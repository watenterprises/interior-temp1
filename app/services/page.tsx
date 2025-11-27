import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check } from "lucide-react";

const services = [
    {
        title: "Residential Design",
        description: "Complete interior design solutions for homes, apartments, and villas.",
        features: [
            "Space planning & layout",
            "Custom furniture design",
            "Material & finish selection",
            "Lighting design",
            "Project management",
        ],
    },
    {
        title: "Commercial Spaces",
        description: "Functional and aesthetic designs for offices, retail, and hospitality.",
        features: [
            "Brand-aligned interiors",
            "Ergonomic workspace design",
            "Retail display solutions",
            "Hospitality ambiance",
            "Turnkey execution",
        ],
    },
    {
        title: "Design Consultation",
        description: "Expert advice on layout, colors, materials, and styling.",
        features: [
            "On-site consultation",
            "Mood boards & concepts",
            "Material sourcing",
            "Color palette selection",
            "Styling recommendations",
        ],
    },
];

const pricingTiers = [
    {
        name: "Essential",
        price: "₹1,500/sq.ft",
        description: "Perfect for budget-conscious projects",
        features: [
            "2D floor plans",
            "Basic material selection",
            "Up to 2 design revisions",
            "Email support",
        ],
    },
    {
        name: "Premium",
        price: "₹2,500/sq.ft",
        description: "Our most popular package",
        features: [
            "3D visualizations",
            "Custom furniture design",
            "Unlimited revisions",
            "Dedicated project manager",
            "Site supervision",
        ],
        highlighted: true,
    },
    {
        name: "Luxury",
        price: "Custom",
        description: "Bespoke design for discerning clients",
        features: [
            "Everything in Premium",
            "Imported materials sourcing",
            "Art curation & styling",
            "White-glove service",
            "Post-completion support",
        ],
    },
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="text-center">
                    <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Our Services</h1>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        Comprehensive design solutions tailored to your vision and lifestyle.
                    </p>
                </Container>
            </Section>

            {/* Services */}
            <Section>
                <Container>
                    <div className="grid gap-12 md:grid-cols-3">
                        {services.map((service, i) => (
                            <div key={i} className="space-y-4">
                                <h3 className="font-serif text-2xl font-bold">{service.title}</h3>
                                <p className="text-muted-foreground">{service.description}</p>
                                <ul className="space-y-2">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="flex items-start gap-2">
                                            <Check className="mt-1 h-4 w-4 flex-shrink-0 text-secondary" />
                                            <span className="text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Pricing */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container>
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">Pricing Packages</h2>
                        <p className="text-muted-foreground">Transparent pricing for every budget</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {pricingTiers.map((tier, i) => (
                            <div
                                key={i}
                                className={`rounded-lg border p-8 ${tier.highlighted
                                        ? "border-secondary bg-white shadow-lg dark:bg-gray-950"
                                        : "border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950"
                                    }`}
                            >
                                {tier.highlighted && (
                                    <div className="mb-4 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-white">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="mb-2 font-serif text-2xl font-bold">{tier.name}</h3>
                                <div className="mb-2 font-serif text-3xl font-bold">{tier.price}</div>
                                <p className="mb-6 text-sm text-muted-foreground">{tier.description}</p>
                                <ul className="mb-8 space-y-3">
                                    {tier.features.map((feature, j) => (
                                        <li key={j} className="flex items-start gap-2">
                                            <Check className="mt-1 h-4 w-4 flex-shrink-0 text-secondary" />
                                            <span className="text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button asChild className="w-full" variant={tier.highlighted ? "default" : "outline"}>
                                    <Link href="/contact">Get Started</Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>
        </div>
    );
}
