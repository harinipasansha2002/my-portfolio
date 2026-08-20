import { useState, useEffect } from "react";

const roles = [
    "Software Engineer",
    "Full Stack Developer",
    "Mobile Developer",
];

export const HeroSection = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(120);

    useEffect(() => {
        const fullText = roles[currentRoleIndex];

        const handleTyping = () => {
            if (!isDeleting) {
                setCurrentText(fullText.substring(0, currentText.length + 1));
                if (currentText === fullText) {
                    setTimeout(() => setIsDeleting(true), 1800);
                    setTypingSpeed(100);
                    return;
                }
            } else {
                setCurrentText(fullText.substring(0, currentText.length - 1));
                if (currentText === "") {
                    setIsDeleting(false);
                    setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
                    setTypingSpeed(120);
                    return;
                }
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? 50 : typingSpeed);
        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

    return (
        <section
            id="hero"
            className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center pt-24 pb-8 sm:pt-28 sm:pb-12 px-4 md:px-8 overflow-hidden"
        >
            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* Left Column - Information */}
                    <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10 space-y-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                            <span className="opacity-0 animate-fade-in">Hi, I'm </span>
                            <span className="text-primary opacity-0 animate-fade-in-delay-1">
                                Harini
                            </span>
                            <span className="text-glow ml-2 opacity-0 animate-fade-in-delay-2">
                                Pasansha
                            </span>
                        </h1>

                        <div className="text-2xl md:text-3xl font-semibold text-primary min-h-[40px] flex items-center justify-center lg:justify-start opacity-0 animate-fade-in-delay-3">
                            <span>{currentText}</span>
                            <span className="inline-block w-0.5 h-7 md:h-8 bg-primary ml-1 animate-pulse" />
                        </div>

                        <p className="text-lg md:text-xl text-foreground/90 max-w-xl leading-relaxed opacity-0 animate-fade-in-delay-3">
                            I build scalable web and mobile applications with modern technologies, focusing on clean code, practical solutions, and great user experiences.
                        </p>

                        {/* Two Action Buttons */}
                        <div className="flex gap-4 pt-4 justify-center lg:justify-start opacity-0 animate-fade-in-delay-4">
                            <a href="#contact" className="cosmic-button">
                                Get In Touch
                            </a>
                            <a
                                href="/Harini Pasansha CV.pdf"
                                download="Harini_Pasansha_CV.pdf"
                                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* Right Column - Circle Photo with clean relevant color border (No shadows) */}
                    <div className="lg:col-span-5 flex items-center justify-center z-10">
                        <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-2 sm:border-4 border-primary overflow-hidden bg-background">
                            <img
                                src="/profile.jpg"
                                alt="Harini Pasansha"
                                className="w-full h-full object-cover object-[center_15%]"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};