import { Calendar, GraduationCap, Briefcase, ChevronRight } from "lucide-react";

export const AboutSection = () => {
    const education = [
        {
            period: "2023 - Present",
            title: "BEng (Hons) Software Engineering",
            institution: "University of Westminster | IIT, Colombo",
            description: "Undergraduate degree focusing on software engineering, algorithms, databases, web and mobile development.",
        },
        {
            period: "Feb - Jul 2023",
            title: "Cambridge English Certificate in ESOL International",
            institution: "Cambridge English",
            description: "Entry Level Certificate in ESOL International (Entry 3 / Preliminary).",
        },
        {
            period: "2023",
            title: "Certificate in Computer Literacy",
            institution: "Open University of Sri Lanka",
            description: "Certificate of Completion in Computer Literacy.",
        },
        {
            period: "2008 - 2022",
            title: "G.C.E. Advanced Level",
            institution: "G/Dharmasoka College, Ambalangoda",
            description: "Completed G.C.E. Advanced Level in the Physical Science (Mathematics) Stream.",
        },
    ];

    const experience = [
        {
            period: "Sept 2025 - Aug 2026",
            title: "Software Engineering Intern",
            company: "Sri Lanka Telecom PLC | Colombo",
            description: "Contributed to real-world web and mobile applications across frontend, backend, databases, APIs, authentication, and application maintenance.",
            projects: [
                {
                    name: "Hospital Management System Prototype",
                    modules: [
                        "Web & Mobile Application Module",
                        "Running Number Module - Team Leader",
                    ],
                },
                {
                    name: "Digital Paper Reduction System (DPRS)",
                    role: "Mobile Application - Team Leader",
                },
                {
                    name: "Saloon Booking System Prototype",
                    role: "Mobile Application",
                },
            ],
            tech: ["Flutter", "Dart", "Next.js", "Node.js", "PostgreSQL", "Prisma", "MongoDB", "REST APIs"],
        },
    ];

    return (
        <section id="about" className="py-12 md:py-16 px-4 relative z-10">
            <div className="container mx-auto max-w-6xl">

                {/* About Me Section Header */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        About <span className="text-primary text-glow">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 rounded-full" />
                </div>

                {/* About Me Introduction Card */}
                <div className="max-w-4xl mx-auto mb-14 md:mb-16">
                    <div className="bg-card/50 backdrop-blur-md rounded-2xl border border-border/80 p-8 sm:p-12 shadow-sm transition-all duration-300 hover:border-primary/40">
                        <div className="space-y-6 text-center">
                            <p className="text-foreground/85 text-base sm:text-lg leading-relaxed">
                                I'm Harini Pasansha, a Software Engineering undergraduate with one year of hands-on industry experience in full-stack web and mobile application development.
                                During my internship, I had the opportunity to work on real-world production systems and contribute to both frontend and backend development.
                            </p>

                            <p className="text-foreground/85 text-base sm:text-lg leading-relaxed">
                                I enjoy turning ideas into practical, user-focused software and solving problems through technology.
                                My experience includes developing web and mobile applications, authentication systems, RESTful APIs, and database-integrated features using modern development technologies.
                            </p>

                            <p className="text-foreground/85 text-base sm:text-lg leading-relaxed">
                                I'm a quick learner who enjoys exploring new technologies and taking on challenging problems.
                                I also value teamwork, communication, and taking responsibility for my work, with a continuous goal of growing as a software engineer.
                            </p>
                        </div>
                    </div>
                </div>

                {/* My Journey Section Header */}
                <div className="text-center mb-14">
                    <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        My <span className="text-primary text-glow">Journey</span>
                    </h3>
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 rounded-full" />
                </div>

                {/* Two-Column Journey Layout (Education & Experience) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">

                    {/* Column 1: Education */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
                                <GraduationCap size={26} />
                            </div>
                            <h4 className="text-2xl font-bold text-foreground">Education</h4>
                        </div>

                        {/* Education Timeline */}
                        <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 space-y-6 ml-3">
                            {education.map((item, index) => (
                                <div key={index} className="relative group">
                                    {/* Timeline Node Dot */}
                                    <div className="absolute -left-[31px] sm:-left-[39px] top-4 w-4 h-4 rounded-full bg-primary ring-4 ring-background transition-transform duration-300 group-hover:scale-125 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

                                    {/* Card */}
                                    <div className="bg-card/40 backdrop-blur-md rounded-xl border border-border/80 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/60">
                                        <div className="flex items-center gap-2 text-primary font-semibold text-xs sm:text-sm mb-1.5 justify-start">
                                            <Calendar size={14} />
                                            <span>{item.period}</span>
                                        </div>
                                        <h5 className="text-base sm:text-lg font-bold text-foreground mb-1">
                                            {item.title}
                                        </h5>
                                        <p className="text-sm font-medium text-primary/90 mb-2">
                                            {item.institution}
                                        </p>
                                        <p className="text-foreground/75 text-xs sm:text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Experience */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
                                <Briefcase size={26} />
                            </div>
                            <h4 className="text-2xl font-bold text-foreground">Experience</h4>
                        </div>

                        {/* Experience Timeline */}
                        <div className="relative pl-6 sm:pl-8 border-l-2 border-primary/30 space-y-6 ml-3">
                            {experience.map((item, index) => (
                                <div key={index} className="relative group">
                                    {/* Timeline Node Dot */}
                                    <div className="absolute -left-[31px] sm:-left-[39px] top-4 w-4 h-4 rounded-full bg-primary ring-4 ring-background transition-transform duration-300 group-hover:scale-125 shadow-[0_0_10px_rgba(167,139,250,0.5)]" />

                                    {/* Card */}
                                    <div className="bg-card/40 backdrop-blur-md rounded-xl border border-border/80 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/60">
                                        <div className="flex items-center gap-2 text-primary font-semibold text-xs sm:text-sm mb-1.5 justify-start">
                                            <Calendar size={14} />
                                            <span>{item.period}</span>
                                        </div>
                                        <h5 className="text-base sm:text-lg font-bold text-foreground mb-1">
                                            {item.title}
                                        </h5>
                                        <p className="text-sm font-medium text-primary/90 mb-3">
                                            {item.company}
                                        </p>
                                        <p className="text-foreground/75 text-xs sm:text-sm leading-relaxed mb-4">
                                            {item.description}
                                        </p>

                                        {/* Major Projects Highlight List */}
                                        {item.projects && (
                                            <div className="mb-4 pt-3 border-t border-border/60">
                                                <span className="text-xs font-semibold uppercase tracking-wider text-foreground/60 block mb-3 text-center">
                                                    Major Projects
                                                </span>
                                                <div className="space-y-2.5">
                                                    {item.projects.map((proj, i) => (
                                                        <div key={i} className="text-xs sm:text-sm">
                                                            <div className="flex items-start gap-2 text-left">
                                                                <ChevronRight size={15} className="text-primary mt-0.5 shrink-0" />
                                                                <span className="font-semibold text-foreground">{proj.name}</span>
                                                            </div>

                                                            {/* If project has a role, cleanly indented at pl-10 without bullet */}
                                                            {proj.role && (
                                                                <div className="pl-10 pt-1 text-foreground/75 text-left">
                                                                    <span>{proj.role}</span>
                                                                </div>
                                                            )}

                                                            {/* If project has multiple modules, cleanly indented at pl-10 */}
                                                            {proj.modules && (
                                                                <div className="pl-10 pt-1 space-y-1 text-left">
                                                                    {proj.modules.map((mod, modIdx) => (
                                                                        <div key={modIdx} className="text-foreground/75 flex items-center gap-2 text-left">
                                                                            <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                                                                            <span>{mod}</span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Technology Tags */}
                                        {item.tech && (
                                            <div className="pt-3 border-t border-border/40">
                                                <span className="text-xs font-semibold uppercase tracking-wider text-foreground/60 block mb-2.5 text-center">
                                                    Technologies
                                                </span>
                                                <div className="flex flex-wrap gap-1.5 justify-center">
                                                    {item.tech.map((t, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                                                        >
                                                            {t}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};