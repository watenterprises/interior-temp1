import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const steps = [
    {
        number: "01",
        title: "Discovery Call",
        description: "We start with a conversation to understand your vision, lifestyle, and budget.",
        duration: "30 mins",
    },
    {
        number: "02",
        title: "Site Visit & Measurement",
        description: "Our team visits your space to take measurements and assess the site conditions.",
        duration: "1-2 hours",
    },
    {
        number: "03",
        title: "Concept Development",
        description: "We create mood boards, floor plans, and 3D visualizations for your approval.",
        duration: "1-2 weeks",
    },
    {
        number: "04",
        title: "Design Refinement",
        description: "Based on your feedback, we refine the design until it perfectly matches your vision.",
        duration: "1 week",
    },
    {
        number: "05",
        title: "Execution & Supervision",
        description: "Our project managers oversee the entire execution, ensuring quality and timelines.",
        duration: "4-12 weeks",
    },
    {
        number: "06",
        title: "Final Reveal",
        description: "We hand over your beautifully transformed space, ready to be lived in.",
        duration: "1 day",
    },
];

export default function ProcessPage() {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="text-center">
                    <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Our Process</h1>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        A seamless journey from concept to completion, designed around you.
                    </p>
                </Container>
            </Section>

            {/* Steps */}
            <Section>
                <Container className="mx-auto max-w-4xl">
                    <div className="space-y-12">
                        {steps.map((step, i) => (
                            <div key={i} className="flex gap-6">
                                <div className="flex-shrink-0">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 font-serif text-xl font-bold text-secondary">
                                        {step.number}
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <div className="mb-2 flex items-center gap-3">
                                        <h3 className="font-serif text-2xl font-bold">{step.title}</h3>
                                        <span className="text-sm text-muted-foreground">({step.duration})</span>
                                    </div>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Timeline */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="mx-auto max-w-3xl text-center">
                    <h2 className="mb-6 font-serif text-3xl font-bold">Typical Timeline</h2>
                    <div className="grid gap-6 md:grid-cols-3">
                        <div className="rounded-lg border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
                            <p className="mb-2 font-serif text-3xl font-bold text-secondary">2-3</p>
                            <p className="text-sm font-medium">Weeks</p>
                            <p className="mt-2 text-sm text-muted-foreground">Design Phase</p>
                        </div>
                        <div className="rounded-lg border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
                            <p className="mb-2 font-serif text-3xl font-bold text-secondary">6-12</p>
                            <p className="text-sm font-medium">Weeks</p>
                            <p className="mt-2 text-sm text-muted-foreground">Execution Phase</p>
                        </div>
                        <div className="rounded-lg border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
                            <p className="mb-2 font-serif text-3xl font-bold text-secondary">30</p>
                            <p className="text-sm font-medium">Days</p>
                            <p className="mt-2 text-sm text-muted-foreground">Post-Completion Support</p>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* CTA */}
            <Section>
                <Container className="mx-auto max-w-3xl text-center">
                    <h2 className="mb-4 font-serif text-3xl font-bold">Ready to get started?</h2>
                    <p className="mb-8 text-muted-foreground">
                        Let&apos;s discuss your project and create something beautiful together.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/contact">Book a Consultation</Link>
                    </Button>
                </Container>
            </Section>
        </div>
    );
}
