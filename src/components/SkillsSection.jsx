import {
    Smartphone,
    Server,
    Database,
    Wrench,
    Users,
    Lightbulb,
    Clock,
    MessageSquare,
    Brain,
} from "lucide-react";

const skillCategories = [
    {
        category: "Frontend & Mobile Development",
        icon: Smartphone,
        skills: [
            { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
            { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
            { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
            { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", invert: true },
            { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
            { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
            { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
            { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
        ],
    },
    {
        category: "Backend & APIs",
        icon: Server,
        skills: [
            { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
            { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg", invert: true },
            { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
            { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
            { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
            { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
            { name: "REST APIs", icon: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png", invert: true },
        ],
    },
    {
        category: "Databases & Cloud",
        icon: Database,
        skills: [
            { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
            { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
            { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
            { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
            { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg" },
        ],
    },
    {
        category: "Developer Tools & Design",
        icon: Wrench,
        skills: [
            { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
            { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", invert: true },
            { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
            { name: "Android Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg" },
            { name: "IntelliJ IDEA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg" },
            { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
            { name: "XAMPP", icon: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/xampp.svg", invert: true },
            { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
        ],
    },
];

const softSkills = [
    { name: "Leadership", icon: Users },
    { name: "Teamwork", icon: Users },
    { name: "Problem Solving", icon: Lightbulb },
    { name: "Time Management", icon: Clock },
    { name: "Communication", icon: MessageSquare },
    { name: "Creativity", icon: Brain },
];

export const SkillsSection = () => {
    return (
        <section id="skills" className="py-12 md:py-16 px-4 relative z-10">
            <div className="container mx-auto max-w-6xl">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        My <span className="text-primary text-glow">Skills</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 rounded-full" />
                    <p className="text-foreground/75 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        The technologies, tools, and platforms I work with to build scalable and responsive applications.
                    </p>
                </div>

                {/* Categorized Tech Cards */}
                <div className="space-y-12 mb-16">
                    {skillCategories.map((cat, catIdx) => {
                        const CategoryIcon = cat.icon;
                        return (
                            <div key={catIdx} className="space-y-5">
                                {/* Category Header */}
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
                                        <CategoryIcon size={20} />
                                    </div>
                                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-foreground">
                                        {cat.category}
                                    </h3>
                                    <div className="flex-1 h-px rounded-full opacity-40 ml-2 bg-gradient-to-r from-primary/30 to-transparent" />
                                </div>

                                {/* Skills Grid */}
                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
                                    {cat.skills.map((skill, index) => (
                                        <div
                                            key={index}
                                            className="group relative flex flex-col items-center justify-center gap-2 p-3 sm:p-4 rounded-2xl cursor-pointer overflow-hidden min-h-[105px]
                                                       transition-all duration-300 ease-out bg-card/40 backdrop-blur-md border border-border/80
                                                       hover:-translate-y-1.5 hover:scale-[1.04] hover:border-primary hover:bg-primary/5
                                                       hover:shadow-[0_0_20px_rgba(167,139,250,0.35)]"
                                        >
                                            {/* Light Sweep Animation Overlay */}
                                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full
                                                            transition-transform duration-700 ease-in-out pointer-events-none
                                                            bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

                                            {/* Top Accent Line on Hover in Primary Theme */}
                                            <div
                                                className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-2/3
                                                            transition-all duration-300 ease-out rounded-full bg-gradient-to-r from-transparent via-primary to-transparent"
                                            />

                                            {/* Corner Indicator Dot */}
                                            <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_6px_2px_rgba(167,139,250,0.5)]" />

                                            {/* Icon Container with Official Tech Logo Image */}
                                            <div className="relative flex items-center justify-center w-10 h-10 transition-transform duration-300 group-hover:scale-110">
                                                <img
                                                    src={skill.icon}
                                                    alt={skill.name}
                                                    loading="lazy"
                                                    className={`w-8 h-8 sm:w-9 sm:h-9 object-contain relative z-10 transition-all duration-300 drop-shadow-sm ${skill.invert ? "invert" : ""}`}
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                    }}
                                                />
                                            </div>

                                            {/* Tech Name Label */}
                                            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-center
                                                          text-foreground/80 group-hover:text-primary
                                                          transition-colors duration-200 leading-tight truncate max-w-full">
                                                {skill.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Professional / Soft Skills Section */}
                <div className="bg-card/40 backdrop-blur-md rounded-2xl border border-border/80 p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-primary/40">
                    <div className="text-center mb-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                            Soft Skills
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {softSkills.map((soft, index) => {
                            const SoftIcon = soft.icon;
                            return (
                                <div
                                    key={index}
                                    className="p-4 rounded-xl bg-background/50 border border-border/70 flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:scale-105 group"
                                >
                                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                                        <SoftIcon size={18} />
                                    </div>
                                    <span className="text-xs sm:text-sm font-semibold text-foreground/90">
                                        {soft.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
