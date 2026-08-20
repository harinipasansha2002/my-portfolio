import { ArrowUp } from "lucide-react";

// Official Tech & Social Icon URLs from CDN
const GITHUB_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";
const LINKEDIN_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg";
const INSTAGRAM_ICON = "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg";
const FACEBOOK_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/facebook/facebook-original.svg";

export const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const quickLinks = [
        { name: "Home", href: "#hero" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        {
            name: "GitHub",
            href: "https://github.com/harinipasansha2002",
            icon: GITHUB_ICON,
            invert: true,
        },
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/harini-pasansha-9b50b8295/",
            icon: LINKEDIN_ICON,
            invert: false,
        },
        {
            name: "Instagram",
            href: "https://www.instagram.com/harinipasansha",
            icon: INSTAGRAM_ICON,
            invert: true,
        },
        {
            name: "Facebook",
            href: "https://www.facebook.com/harini.pasansha",
            icon: FACEBOOK_ICON,
            invert: false,
        },
    ];

    return (
        <footer className="relative z-10 bg-background/80 backdrop-blur-md border-t border-border/60">
            {/* Top Subtle Ambient Gradient Line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <div className="container mx-auto max-w-6xl px-4 pt-8 sm:pt-10 pb-6 sm:pb-7">
                {/* Main Content (2-Column Balanced Layout) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start justify-between pb-8 sm:pb-9 border-b border-border/40">

                    {/* Left: Branding, Tagline & Circular Social Icons */}
                    <div className="space-y-5 text-left">
                        <a href="#hero" className="inline-block text-2xl sm:text-3xl font-black tracking-wider uppercase">
                            <span className="text-primary text-glow">HARINI</span>{" "}
                            <span className="text-foreground">PASANSHA</span>
                        </a>

                        <p className="text-foreground/80 text-sm sm:text-base leading-relaxed max-w-lg">
                            Building scalable web and mobile applications with a focus on clean code, reliable solutions, and exceptional user experiences.
                        </p>

                        {/* Circular Social Buttons (GitHub, LinkedIn, Instagram, Facebook) */}
                        <div className="flex items-center gap-3.5 pt-2">
                            {socialLinks.map((social, sIdx) => (
                                <a
                                    key={sIdx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${social.name} Profile`}
                                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-card/60 border border-border/80 hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(167,139,250,0.35)] transition-all duration-300 hover:scale-110 shadow-sm flex items-center justify-center cursor-pointer"
                                >
                                    <img
                                        src={social.icon}
                                        alt={social.name}
                                        className={`w-5 h-5 sm:w-5.5 sm:h-5.5 object-contain ${social.invert ? "invert" : ""}`}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right: Quick Links */}
                    <div className="space-y-4 md:text-right text-left">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50">
                            QUICK LINKS
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a
                                        href={link.href}
                                        className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors duration-200 inline-block hover:translate-x-0.5 md:hover:-translate-x-0.5"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar: Copyright & Circular Back-to-Top Arrow */}
                <div className="pt-5 sm:pt-6 relative flex items-center justify-center">
                    {/* Centered Copyright */}
                    <p className="text-xs sm:text-sm text-foreground/60 text-center">
                        © {new Date().getFullYear()} <span className="font-medium text-foreground/80">Harini Pasansha</span>. All rights reserved.
                    </p>

                    {/* Circular Back-to-Top Arrow Button with Border Glow Hover Style */}
                    <button
                        onClick={scrollToTop}
                        aria-label="Scroll to top"
                        className="absolute right-0 p-2.5 sm:p-3 rounded-full bg-card/60 border border-border/80 text-foreground hover:text-primary hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_25px_rgba(167,139,250,0.35)] transition-all duration-300 shadow-md cursor-pointer hover:scale-110 active:scale-95 flex items-center justify-center"
                    >
                        <ArrowUp size={18} strokeWidth={2.2} />
                    </button>
                </div>
            </div>
        </footer>
    );
};
