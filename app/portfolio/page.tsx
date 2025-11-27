import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PortfolioGrid, type Project } from "@/components/portfolio/portfolio-grid";

const projects: Project[] = [
    {
        id: "1",
        title: "Modern Villa",
        category: "Residence",
        location: "Bangalore",
        image: "bg-stone-200",
    },
    {
        id: "2",
        title: "Tech Office",
        category: "Commercial",
        location: "Whitefield",
        image: "bg-slate-200",
    },
    {
        id: "3",
        title: "Boutique Hotel",
        category: "Hospitality",
        location: "Goa",
        image: "bg-orange-100",
    },
    {
        id: "4",
        title: "Luxury Apartment",
        category: "Residence",
        location: "Indiranagar",
        image: "bg-neutral-200",
    },
    {
        id: "5",
        title: "Co-working Space",
        category: "Commercial",
        location: "Koramangala",
        image: "bg-zinc-200",
    },
    {
        id: "6",
        title: "Penthouse",
        category: "Residence",
        location: "Hebbal",
        image: "bg-gray-200",
    },
];

export default function PortfolioPage() {
    return (
        <div className="flex flex-col">
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="text-center">
                    <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Our Portfolio</h1>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        A curated selection of our finest work across residential and commercial spaces.
                    </p>
                </Container>
            </Section>

            <Section>
                <Container>
                    <PortfolioGrid projects={projects} />
                </Container>
            </Section>
        </div>
    );
}
