import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gray-900 text-white">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 z-0 bg-neutral-900">
          {/* In a real app, use Next/Image with a high-res photo here */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <Container className="relative z-10 text-center">
          <h1 className="mb-6 font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Bespoke interiors that <br className="hidden md:block" />
            feel personal.
          </h1>
          <p className="mb-8 text-lg text-gray-200 md:text-xl">
            Crafted for modern living. Elevating spaces with timeless design.
          </p>
          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Button asChild size="lg" className="min-w-[160px]">
              <Link href="/portfolio">View Portfolio</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="min-w-[160px] border-white text-white hover:bg-white hover:text-gray-900">
              <Link href="/contact">Book Consult</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Featured Projects */}
      <Section>
        <Container>
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold md:text-4xl">Featured Projects</h2>
              <p className="mt-2 text-muted-foreground">Curated spaces that inspire.</p>
            </div>
            <Button asChild variant="link" className="hidden md:inline-flex">
              <Link href="/portfolio" className="group">
                View all projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group relative overflow-hidden rounded-lg bg-gray-100">
                <div className="aspect-[4/5] w-full bg-gray-200 transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 p-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <h3 className="font-serif text-xl font-bold">Project Name {item}</h3>
                  <p className="text-sm text-gray-200">Residence • Bangalore</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Button asChild variant="link">
              <Link href="/portfolio">View all projects</Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Services Teaser */}
      <Section className="bg-gray-50 dark:bg-gray-900/50">
        <Container>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold md:text-4xl">Our Expertise</h2>
            <p className="mt-4 text-muted-foreground">
              Comprehensive design services tailored to your lifestyle and needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Residential Design", desc: "Full-service interior design for homes, apartments, and villas." },
              { title: "Commercial Spaces", desc: "Functional and aesthetic designs for offices, retail, and hospitality." },
              { title: "Consultation", desc: "Expert advice on layout, colors, and material selection." },
            ].map((service, i) => (
              <div key={i} className="rounded-lg border border-gray-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-950">
                <h3 className="mb-3 font-serif text-xl font-bold">{service.title}</h3>
                <p className="text-muted-foreground">{service.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section>
        <Container>
          <div className="rounded-2xl bg-primary px-6 py-16 text-center text-white md:px-12 md:py-24">
            <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Ready to transform your space?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-300">
              Let&apos;s create something beautiful together. Book a free consultation to discuss your project.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-primary hover:bg-secondary/90">
              <Link href="/contact">Start Your Project</Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
