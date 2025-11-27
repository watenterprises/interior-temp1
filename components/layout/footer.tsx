import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Footer() {
    return (
        <footer className="border-t border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950">
            <Container className="py-12 md:py-16">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-bold">StudioLuxe</h3>
                        <p className="text-sm text-muted-foreground">
                            Bespoke interiors that feel personal. Crafted for modern living.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Navigation</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="/portfolio" className="hover:text-primary">
                                    Portfolio
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-primary">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-primary">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-primary">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Social</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link href="#" className="hover:text-primary">
                                    Instagram
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">
                                    Pinterest
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="hover:text-primary">
                                    LinkedIn
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 text-sm font-semibold">Contact</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>hello@studioluxe.com</li>
                            <li>+91 98765 43210</li>
                            <li>Bangalore, India</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-100 pt-8 text-center text-sm text-muted-foreground dark:border-gray-800">
                    © {new Date().getFullYear()} StudioLuxe Interiors. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}
