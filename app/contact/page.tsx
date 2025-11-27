import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <Section className="bg-gray-50 dark:bg-gray-900/50">
                <Container className="text-center">
                    <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">Get In Touch</h1>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        Ready to transform your space? Let&apos;s start a conversation.
                    </p>
                </Container>
            </Section>

            {/* Contact Form & Info */}
            <Section>
                <Container>
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* Form */}
                        <div>
                            <h2 className="mb-6 font-serif text-2xl font-bold">Send us a message</h2>
                            <form className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="mb-2 block text-sm font-medium">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full rounded-md border border-gray-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-800 dark:bg-gray-950"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="mb-2 block text-sm font-medium">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full rounded-md border border-gray-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-800 dark:bg-gray-950"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="mb-2 block text-sm font-medium">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full rounded-md border border-gray-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-800 dark:bg-gray-950"
                                        placeholder="+91 98765 43210"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="project" className="mb-2 block text-sm font-medium">
                                        Project Type
                                    </label>
                                    <select
                                        id="project"
                                        className="w-full rounded-md border border-gray-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-800 dark:bg-gray-950"
                                    >
                                        <option>Residential</option>
                                        <option>Commercial</option>
                                        <option>Hospitality</option>
                                        <option>Consultation</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="mb-2 block text-sm font-medium">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={5}
                                        className="w-full rounded-md border border-gray-200 px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-gray-800 dark:bg-gray-950"
                                        placeholder="Tell us about your project..."
                                    />
                                </div>
                                <Button type="submit" className="w-full">
                                    Send Message
                                </Button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="mb-6 font-serif text-2xl font-bold">Contact Information</h2>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <Mail className="mt-1 h-5 w-5 text-secondary" />
                                        <div>
                                            <p className="font-medium">Email</p>
                                            <p className="text-muted-foreground">hello@studioluxe.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Phone className="mt-1 h-5 w-5 text-secondary" />
                                        <div>
                                            <p className="font-medium">Phone</p>
                                            <p className="text-muted-foreground">+91 98765 43210</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <MapPin className="mt-1 h-5 w-5 text-secondary" />
                                        <div>
                                            <p className="font-medium">Office</p>
                                            <p className="text-muted-foreground">
                                                Indiranagar, Bangalore
                                                <br />
                                                Karnataka 560038
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-4 font-serif text-xl font-bold">Office Hours</h3>
                                <div className="space-y-2 text-sm text-muted-foreground">
                                    <p>Monday - Friday: 10:00 AM - 6:00 PM</p>
                                    <p>Saturday: 10:00 AM - 2:00 PM</p>
                                    <p>Sunday: Closed</p>
                                </div>
                            </div>

                            <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-900/50">
                                <h3 className="mb-2 font-serif text-lg font-bold">Book a Consultation</h3>
                                <p className="mb-4 text-sm text-muted-foreground">
                                    Schedule a free 30-minute consultation to discuss your project.
                                </p>
                                <Button variant="outline" className="w-full">
                                    Schedule Call
                                </Button>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>
        </div>
    );
}
