import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMenuOpen]);

    return (
        <>
            <nav 
                className={cn(
                    "fixed w-full z-40 transition-all duration-300",
                    isScrolled && !isMenuOpen ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
                )}
            >
                <div className="container flex items-center justify-between">
                    <a 
                        className="text-xl font-bold text-primary flex items-center"
                        href="#hero"
                    >
                        <span className="relative z-10">
                            <span className="text-glow text-foreground">Harini Pasansha</span> Portfolio
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item, key) => (
                            <a
                                key={key}
                                href={item.href}
                                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Hamburger Toggle Button */}
                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 text-foreground cursor-pointer"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Nav Fullscreen Overlay (Clean, Solid, Full-Screen at all times) */}
            <div
                className={cn(
                    "fixed inset-0 w-screen h-screen h-[100dvh] bg-background/98 z-50 flex flex-col items-center justify-center",
                    "transition-all duration-300 md:hidden",
                    isMenuOpen
                        ? "opacity-100 pointer-events-auto visible"
                        : "opacity-0 pointer-events-none invisible"
                )}
            >
                {/* Close Button at top-right */}
                <button
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute top-5 right-5 p-3 text-foreground hover:text-primary transition-colors cursor-pointer"
                    aria-label="Close menu"
                >
                    <X size={26} />
                </button>

                {/* Centered Mobile Nav Links */}
                <div className="flex flex-col space-y-8 text-2xl font-semibold">
                    {navItems.map((item, key) => (
                        <a
                            key={key}
                            href={item.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-foreground/85 hover:text-primary transition-colors duration-300 text-center tracking-wide"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
};