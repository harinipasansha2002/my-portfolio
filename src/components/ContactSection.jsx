import { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Official Tech Icon Image URLs from CDN (Devicon) matching SkillsSection
const GITHUB_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg";
const LINKEDIN_ICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg";

// Web3Forms Access Key from Environment Variable
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.target);
        formData.append("access_key", WEB3FORMS_ACCESS_KEY);
        formData.append("from_name", "Portfolio Contact Form");
        formData.append("subject", "New Contact Message from Portfolio");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                toast({
                    title: "Message Sent Successfully!",
                    description: "Thank you for reaching out. I have received your email and will get back to you soon.",
                });
                e.target.reset();
            } else {
                toast({
                    title: "Error Sending Message",
                    description: data.message || "Something went wrong. Please check your access key.",
                    variant: "destructive",
                });
            }
        } catch (error) {
            toast({
                title: "Network Error",
                description: "Unable to send your message. Please check your internet connection.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-12 md:py-16 px-4 relative z-10">
            <div className="container mx-auto max-w-6xl">
                {/* Section Header */}
                <div className="text-center mb-14 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                        Get In <span className="text-primary text-glow">Touch</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-4 rounded-full" />
                    <p className="text-foreground/75 text-base sm:text-lg max-w-2xl mx-auto mt-4">
                        Have a project in mind or want to collaborate? Feel free to reach out.
                        I'm always open to discussing new opportunities, collaborations, or just having a friendly chat!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start max-w-5xl mx-auto">
                    {/* Left: Contact Info */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-foreground">
                            Contact Information
                        </h3>

                        <div className="space-y-6">
                            {/* Email Item */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground text-sm sm:text-base">Email</h4>
                                    <a
                                        href="mailto:hpasansha@gmail.com"
                                        className="text-foreground/75 hover:text-primary transition-colors text-sm sm:text-base"
                                    >
                                        hpasansha@gmail.com
                                    </a>
                                </div>
                            </div>

                            {/* Location Item */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground text-sm sm:text-base">Location</h4>
                                    <span className="text-foreground/75 text-sm sm:text-base">
                                        Southern Province, Sri Lanka
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Social Connect Links (Centered & Crisp Visible) */}
                        <div className="pt-10 mt-10 border-t border-border/50 text-center">
                            <h4 className="font-semibold text-foreground text-sm sm:text-base mb-4">Connect With Me</h4>
                            <div className="flex items-center justify-center gap-4">
                                <a 
                                    href="https://www.linkedin.com/in/harini-pasansha-9b50b8295/"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn Profile"
                                    className="p-3 rounded-xl bg-card/60 border border-border/80 hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 shadow-sm flex items-center justify-center"
                                >
                                    <img 
                                        src={LINKEDIN_ICON} 
                                        alt="LinkedIn" 
                                        className="w-5 h-5 object-contain"
                                    />
                                </a>
                                <a 
                                    href="https://github.com/harinipasansha2002"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub Profile"
                                    className="p-3 rounded-xl bg-card/60 border border-border/80 hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 shadow-sm flex items-center justify-center"
                                >
                                    <img 
                                        src={GITHUB_ICON} 
                                        alt="GitHub" 
                                        className="w-5 h-5 object-contain invert"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right: Message Form */}
                    <div className="bg-card/40 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-border/80 shadow-sm transition-all duration-300 hover:border-primary/40">
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6">Send a Message</h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2 text-left">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background/70 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2 text-left">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background/70 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    placeholder="Your Email Address"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2 text-left">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-border/80 bg-background/70 text-foreground text-sm placeholder:text-foreground/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                                    placeholder="Type your message here..."
                                />
                            </div>

                            <button 
                                type="submit"
                                disabled={isSubmitting} 
                                className={cn(
                                    "w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer shadow-md flex items-center justify-center gap-2",
                                    "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(167,139,250,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                                )}
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};