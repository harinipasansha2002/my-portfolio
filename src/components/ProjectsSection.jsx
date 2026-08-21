import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

// Official Tech Icon Image URL from CDN (Devicon) matching SkillsSection
const GITHUB_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";

const projects = [
    {
        id: 1,
        title: "Digital Paper Reduction System (DPRS)",
        description: "A mobile application for the DPRS that digitizes and streamlines paper-based processes such as form submissions, approvals, and document sharing. Supports Workflow and Memo modules to improve communication and reduce reliance on physical documents.",
        image: "/projects/project1.png",
        tags: ["Flutter", "Node.js", "PostgreSQL", "REST APIs"],
    },
    {
        id: 2,
        title: "Hospital Management System Web Application Prototype",
        description: "A web and mobile application prototype designed to streamline healthcare appointment management, authentication, notifications, and patient running number services.",
        image: "/projects/project2.png",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        demoUrl: "https://echannelling.vercel.app/",
    },
    {
        id: 3,
        title: "Running Number",
        description: "A mobile application used inside doctors' rooms to provide up-to-date information about doctor sessions and running numbers, with information displayed through the eChannelling platform and hospital channels.",
        image: "/projects/project3.png",
        tags: ["Flutter", "Node.js", "Supabase", "PostgreSQL"],
    },
    {
        id: 4,
        title: "Saloon Booking System Prototype",
        description: "A mobile application prototype designed to support saloon service management and appointment booking through a user-friendly digital platform.",
        image: "/projects/project4.png",
        tags: ["Flutter", "Node.js", "MongoDB"],
    },
    {
        id: 5,
        title: "Trail Tales",
        description: "An innovative mobile application combining gamification and augmented reality to bring Sri Lankan history and culture to life through interactive exploration, local folklore, historical tales, and mythical adventures.",
        image: "/projects/project5.png",
        tags: ["Kotlin Multiplatform", "Node.js", "Firebase"],
        githubUrl: "https://github.com/harinipasansha2002/Trail-Tales",
    },
    {
        id: 6,
        title: "Real-Time Event Ticketing System",
        description: "A CLI-based Java application that simulates a real-time event ticketing system using the Producer-Consumer pattern and multi-threading, enabling multiple vendors and customers to manage ticket releases and purchases concurrently.",
        image: "/projects/project6.png",
        tags: ["Java", "React.js", "Spring Boot"],
        githubUrl: "https://github.com/harinipasansha2002/CLI-Real_Time_Ticketing_System",
    },
    {
        id: 7,
        title: "Green City",
        description: "A sustainable cities web platform that promotes eco-friendly urban living through interactive galleries, an eco-friendly product marketplace, environmental news, and community engagement features.",
        image: "/projects/project7.png",
        tags: ["HTML", "CSS", "JavaScript"],
        githubUrl: "https://github.com/harinipasansha2002/Green-City",
    },
    {
        id: 8,
        title: "Plane Management Application",
        description: "A Java-based plane management system for private-plane seat reservations, allowing users to buy, cancel, and search for tickets, view seating plans, and track ticket sales.",
        image: "/projects/project8.png",
        tags: ["Java"],
        githubUrl: "https://github.com/harinipasansha2002/Plane-Management-Application",
    },
    {
        id: 9,
        title: "Module Status Finder",
        description: "A Python program that determines student progression outcomes based on university credit rules, featuring input validation, multiple-entry processing, graphical histograms, and text-file data storage.",
        image: "/projects/project9.png",
        tags: ["Python"],
        githubUrl: "https://github.com/harinipasansha2002/Module-Status-Finder",
    },
    {
        id: 10,
        title: "Rock Paper Scissors Lizard Spock",
        description: "A Python GUI-based implementation of the Rock Paper Scissors Lizard Spock game featuring interactive timed rounds, real-time score updates, user-versus-computer gameplay, and visual selection highlights.",
        image: "/projects/project10.png",
        tags: ["Python"],
        githubUrl: "https://github.com/harinipasansha2002/Rock-Paper-Scissors-Lizard-Spock",
    }
];

export const ProjectsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
    };

    // Calculate the 3 visible project indexes (left, middle/center, right)
    const getVisibleProjects = () => {
        const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
        const nextIndex = (currentIndex + 1) % projects.length;

        return [
            { ...projects[prevIndex], position: "left", actualIndex: prevIndex },
            { ...projects[currentIndex], position: "center", actualIndex: currentIndex },
            { ...projects[nextIndex], position: "right", actualIndex: nextIndex },
        ];
    };

    const visibleCards = getVisibleProjects();

    return (
        <section id="projects" className="py-12 md:py-16 px-4 relative z-10 overflow-hidden">
            <div className="container mx-auto max-w-7xl">

                {/* Section Title & Description */}
                <div className="text-center mb-14 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        My <span className="text-primary text-glow">Projects</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 rounded-full" />
                    <p className="text-foreground/75 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Here are some of the projects I've worked on throughout my academic and professional journey, showcasing my experience in web and mobile application development.
                    </p>
                </div>

                {/* 3-Card Spotlight Carousel Container with Generous Outer Spacing */}
                <div className="relative max-w-6xl mx-auto flex items-center justify-center px-6 sm:px-16 md:px-24 lg:px-28">

                    {/* Left Navigation Arrow (Border and Glow Hover, No Solid Purple Fill) */}
                    <button
                        onClick={prevSlide}
                        aria-label="Previous project"
                        className="absolute left-0 sm:left-2 md:left-4 lg:left-6 z-30 p-3.5 sm:p-4 rounded-full bg-card/85 backdrop-blur-md border border-border/80 text-foreground hover:text-primary hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_25px_rgba(167,139,250,0.35)] transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Cards Carousel Viewport */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center justify-center py-4">
                        {visibleCards.map((item, idx) => {
                            const isCenter = item.position === "center";
                            return (
                                <div
                                    key={idx}
                                    onClick={() => !isCenter && setCurrentIndex(item.actualIndex)}
                                    className={`relative bg-card/40 backdrop-blur-md rounded-xl border transition-all duration-500 overflow-hidden flex flex-col justify-between
                                        ${isCenter
                                            ? "border-primary/80 shadow-[0_0_30px_rgba(167,139,250,0.25)] scale-100 md:scale-105 z-20 opacity-100 bg-card/70"
                                            : "border-border/60 opacity-60 md:opacity-75 scale-95 z-10 cursor-pointer hover:opacity-90 hover:border-primary/40 hidden md:flex"
                                        }
                                    `}
                                    style={{ minHeight: "480px" }}
                                >
                                    <div>
                                        {/* Project Preview Image Area with Ambient Blurred Glow Backdrop */}
                                        <div className="h-48 sm:h-52 overflow-hidden relative border-b border-border/50 bg-background/90 flex items-center justify-center">
                                            {/* 1. Ambient Blurred Backdrop Image */}
                                            <img
                                                src={item.image}
                                                alt=""
                                                aria-hidden="true"
                                                className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />

                                            {/* Subtle Vignette Gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-black/20 pointer-events-none" />

                                            {/* 2. Foreground Crisp Screenshot */}
                                            <div className="relative z-10 w-full h-full p-2.5 sm:p-3 flex items-center justify-center">
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    className="max-h-full max-w-full object-contain rounded-md shadow-2xl transition-transform duration-500 hover:scale-105"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Card Body Content */}
                                        <div className="p-5 sm:p-6 pb-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                {/* Tech Stack Badges */}
                                                <div className="flex flex-wrap gap-1 mb-2.5">
                                                    {item.tags.map((tag, tIdx) => (
                                                        <span
                                                            key={tIdx}
                                                            className="px-2 py-0.5 text-[10px] sm:text-[10.5px] font-medium rounded-full bg-background/80 text-foreground/80 border border-border/70"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Project Title */}
                                                <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5 leading-snug">
                                                    {item.title}
                                                </h3>

                                                {/* Project Description */}
                                                <p className="text-foreground/75 text-xs sm:text-[13px] leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>

                                            {/* Card Action Buttons (Demo Link & GitHub) */}
                                            {(item.demoUrl || item.githubUrl) && (
                                                <div className="pt-4 flex items-center justify-start gap-2.5">
                                                    {item.demoUrl && (
                                                        <a
                                                            href={item.demoUrl}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            aria-label="View Live Demo"
                                                            className="p-2.5 rounded-lg bg-background/60 border border-border/70 text-foreground hover:text-primary hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center cursor-pointer"
                                                        >
                                                            <ExternalLink size={18} />
                                                        </a>
                                                    )}
                                                    {item.githubUrl && (
                                                        <a
                                                            href={item.githubUrl}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            aria-label="View Github Repository"
                                                            className="p-2.5 rounded-lg bg-background/60 border border-border/70 hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center cursor-pointer"
                                                        >
                                                            <img
                                                                src={GITHUB_ICON}
                                                                alt="GitHub"
                                                                className="w-4.5 h-4.5 object-contain invert"
                                                            />
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Navigation Arrow (Border and Glow Hover, No Solid Purple Fill) */}
                    <button
                        onClick={nextSlide}
                        aria-label="Next project"
                        className="absolute right-0 sm:right-2 md:right-4 lg:right-6 z-30 p-3.5 sm:p-4 rounded-full bg-card/85 backdrop-blur-md border border-border/80 text-foreground hover:text-primary hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_25px_rgba(167,139,250,0.35)] transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 cursor-pointer"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Pagination Dots Indicator */}
                <div className="flex justify-center items-center gap-2 mt-10">
                    {projects.map((_, dotIdx) => (
                        <button
                            key={dotIdx}
                            onClick={() => setCurrentIndex(dotIdx)}
                            aria-label={`Go to project ${dotIdx + 1}`}
                            className={`transition-all duration-300 rounded-full cursor-pointer ${currentIndex === dotIdx
                                ? "w-8 h-2 bg-primary shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                                : "w-2 h-2 bg-border/80 hover:bg-primary/50"
                                }`}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};