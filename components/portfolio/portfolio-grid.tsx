"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type Project = {
    id: string;
    title: string;
    category: "Residence" | "Commercial" | "Hospitality";
    location: string;
    image: string; // Placeholder color or URL
};

interface PortfolioGridProps {
    projects: Project[];
}

const categories = ["All", "Residence", "Commercial", "Hospitality"];

export function PortfolioGrid({ projects }: PortfolioGridProps) {
    const [filter, setFilter] = React.useState("All");

    const filteredProjects = projects.filter(
        (project) => filter === "All" || project.category === filter
    );

    return (
        <div className="space-y-8">
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2">
                {categories.map((category) => (
                    <Button
                        key={category}
                        variant={filter === category ? "default" : "outline"}
                        onClick={() => setFilter(category)}
                        className="min-w-[100px]"
                    >
                        {category}
                    </Button>
                ))}
            </div>

            {/* Grid */}
            <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence>
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-200">
                                {/* Image Placeholder */}
                                <div className={cn("h-full w-full transition-transform duration-500 group-hover:scale-105", project.image)} />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 p-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <h3 className="font-serif text-xl font-bold">{project.title}</h3>
                                    <p className="text-sm text-gray-200">{project.category} • {project.location}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
