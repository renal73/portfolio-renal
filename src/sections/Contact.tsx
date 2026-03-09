import { useState } from "react";
import { FadeContent, AnimatedContent, Magnet } from "@/components/animations";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "renaldi22773@gmail.com",
    href: "mailto:renaldi22773@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(+62) 858-9154-1009",
    href: "tel:+6285891541009",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karawang, Jawa Barat, Indonesia",
    href: "#",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/renaldi-6a1978233/",
    href: "https://linkedin.com/in/renaldi-6a1978233/",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-gradient-to-tr from-orange-500/5 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <FadeContent delay={0.1}>
            <span className="text-amber-400 font-medium text-sm tracking-wider uppercase mb-4 block">
              Get In Touch
            </span>
          </FadeContent>

          <FadeContent delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h2>
          </FadeContent>

          <FadeContent delay={0.3}>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have a project in mind or want to discuss potential opportunities?
              I&apos;d love to hear from you. Reach out and let&apos;s create
              something amazing together.
            </p>
          </FadeContent>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <FadeContent delay={0.4}>
              <h3 className="text-xl font-semibold text-white mb-6">
                Contact Information
              </h3>
            </FadeContent>

            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <AnimatedContent
                  key={item.label}
                  delay={0.5 + index * 0.1}
                  direction="left"
                >
                  <Magnet strength={0.15} range={60}>
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex items-center gap-4 p-4 rounded-xl glass hover:bg-amber-500/5 hover:border-amber-500/20 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                        <item.icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-gray-500 text-xs uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className="text-gray-300 group-hover:text-white transition-colors">
                          {item.value}
                        </p>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100" />
                    </a>
                  </Magnet>
                </AnimatedContent>
              ))}
            </div>

            {/* Social links */}
            <FadeContent delay={0.9}>
              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
                Follow Me
              </h4>
              <div className="flex gap-3">
                {[
                  {
                    icon: Github,
                    href: "https://github.com/renal73",
                    label: "GitHub",
                  },
                  {
                    icon: Linkedin,
                    href: "https://linkedin.com/in/renaldi-6a1978233/",
                    label: "LinkedIn",
                  },
                ].map((social) => (
                  <Magnet key={social.label} strength={0.3} range={50}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl glass hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-gray-400 hover:text-amber-400 transition-colors" />
                    </a>
                  </Magnet>
                ))}
              </div>
            </FadeContent>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <AnimatedContent delay={0.5} direction="right">
              <div className="p-8 rounded-2xl glass">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Send a Message
                </h3>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      Message Sent!
                    </h4>
                    <p className="text-gray-400">
                      Thank you for reaching out. I&apos;ll get back to you
                      soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Your Name
                        </label>
                        <Input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-600 focus:border-amber-500 focus:ring-amber-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                          Email Address
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-600 focus:border-amber-500 focus:ring-amber-500/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Subject
                      </label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Collaboration"
                        required
                        className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-600 focus:border-amber-500 focus:ring-amber-500/20"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Message
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                        required
                        rows={5}
                        className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-600 focus:border-amber-500 focus:ring-amber-500/20 resize-none"
                      />
                    </div>

                    <Magnet strength={0.15} range={80}>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold py-6 transition-all duration-300 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <svg
                              className="animate-spin h-5 w-5"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Send className="w-5 h-5" />
                            Send Message
                          </span>
                        )}
                      </Button>
                    </Magnet>
                  </form>
                )}
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
