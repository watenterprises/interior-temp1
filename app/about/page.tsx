import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const team = [
    {
        name: "Priya Sharma",
        role: "Founder & Principal Designer",
        bio: "15+ years of experience in luxury residential design.",
    },
    {
        name: "Arjun Mehta",
        role: "Senior Designer",
        bio: "Specializes in commercial and hospitality interiors.",
    },
    {
        name: "Neha Kapoor",
        role: "Project Manager",
        bio: "Ensures seamless execution from concept to completion.",
    },
];

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="text-center">
                    <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">About Us</h1>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        Creating timeless spaces that reflect your unique story.
                    </p>
                </Container>
            </Section>

            {/* Story */}
            <Section>
                <Container className="mx-auto max-w-3xl">
                    <h2 className="mb-6 font-serif text-3xl font-bold">Our Story</h2>
                    <div className="space-y-4 text-muted-foreground">
                        <p>
                            Founded in 2015, StudioLuxe Interiors has been transforming spaces across Bangalore
                            and beyond. We believe that great design is not just about aesthetics—it&apos;s about
                            creating environments that enhance the way you live and work.
                        </p>
                        <p>
                            Our approach combines timeless design principles with contemporary sensibilities,
                            resulting in interiors that are both beautiful and functional. Every project is a
                            collaboration, where we listen to your needs, understand your lifestyle, and craft
                            spaces that truly feel like home.
                        </p>
                    </div>
                </Container>
            </Section>

            {/* Team */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container>
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl">Meet Our Team</h2>
                        <p className="text-muted-foreground">Passionate designers dedicated to your vision</p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {team.map((member, i) => (
                            <div key={i} className="text-center">
                                <div className="mb-4 aspect-square w-full rounded-lg bg-gray-200" />
                                <h3 className="mb-1 font-serif text-xl font-bold">{member.name}</h3>
                                <p className="mb-2 text-sm font-medium text-secondary">{member.role}</p>
                                <p className="text-sm text-muted-foreground">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* Awards */}
            <Section>
                <Container className="mx-auto max-w-3xl text-center">
                    <h2 className="mb-6 font-serif text-3xl font-bold">Recognition & Awards</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-lg border border-gray-100 p-6 dark:border-gray-800">
                            <p className="font-semibold">Best Residential Design 2024</p>
                            <p className="text-sm text-muted-foreground">Bangalore Design Awards</p>
                        </div>
                        <div className="rounded-lg border border-gray-100 p-6 dark:border-gray-800">
                            <p className="font-semibold">Top 10 Interior Designers</p>
                            <p className="text-sm text-muted-foreground">Elle Decor India 2023</p>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
