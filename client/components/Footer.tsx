import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Linkedin,
  Instagram,
  MessageCircle,
  ExternalLink,
} from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate subscription
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const footerLinks = {
    services: [
      { name: "Custom AI Solutions", href: "#services" },
      { name: "Website Development", href: "#services" },
      { name: "Digital Marketing", href: "#services" },
      { name: "Data Analytics", href: "#services" },
      { name: "AI Tools & Apps", href: "#tools" },
      { name: "Training Programs", href: "#training" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/team" },
      { name: "Careers", href: "#jobs" },
      { name: "Blog", href: "/blog" },
      { name: "Case Studies", href: "#portfolio" },
      { name: "Contact", href: "#contact" },
    ],
    resources: [
      { name: "Documentation", href: "/docs" },
      { name: "API Reference", href: "/api" },
      { name: "Support Center", href: "/support" },
      { name: "Community", href: "/community" },
      { name: "Webinars", href: "#training" },
      { name: "Downloads", href: "/downloads" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "GDPR", href: "/gdpr" },
      { name: "Refund Policy", href: "/refunds" },
      { name: "SLA", href: "/sla" },
    ],
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/company/thetechnicalbros",
      color: "hover:text-blue-500",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/thetechnicalbros",
      color: "hover:text-pink-500",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: "https://wa.me/2349035866010",
      color: "hover:text-green-500",
    },
  ];

  const scrollToSection = (href: string, e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="container mx-auto container-padding py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Code2 className="h-8 w-8 text-brand-violet" />
                <div className="absolute inset-0 bg-brand-violet/20 rounded-full blur-lg" />
              </div>
              <span className="text-xl font-bold text-gradient">
                TheTechnicalBros
              </span>
            </Link>

            <p className="text-foreground/70 leading-relaxed mb-6 max-w-md">
              Transforming ideas into digital excellence through innovative AI
              solutions, stunning websites, and growth-driven strategies that
              help businesses thrive.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:info@thetechnicalbros.com"
                className="flex items-center text-foreground/70 hover:text-brand-violet transition-colors duration-200"
              >
                <Mail className="w-4 h-4 mr-3" />
                info@thetechnicalbros.com
              </a>
              <a
                href="tel:+2349035866010"
                className="flex items-center text-foreground/70 hover:text-brand-violet transition-colors duration-200"
              >
                <Phone className="w-4 h-4 mr-3" />
                +234 903 586 6010
              </a>
              <div className="flex items-center text-foreground/70">
                <MapPin className="w-4 h-4 mr-3" />
                Lagos, Nigeria
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 bg-background border border-border rounded-lg flex items-center justify-center text-foreground/70 transition-all duration-300 ${social.color} hover:border-current`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={(e) => scrollToSection(link.href, e)}
                    className="text-foreground/70 hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={(e) => scrollToSection(link.href, e)}
                    className="text-foreground/70 hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    onClick={(e) => scrollToSection(link.href, e)}
                    className="text-foreground/70 hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 pt-8 border-t border-border"
        >
          <div className="max-w-md mx-auto text-center lg:text-left lg:max-w-none lg:flex lg:items-center lg:justify-between">
            <div className="lg:flex-1 lg:mr-8">
              <h3 className="text-xl font-semibold mb-2">Stay updated</h3>
              <p className="text-foreground/70 text-sm">
                Get the latest insights on AI, web development, and digital
                marketing delivered to your inbox.
              </p>
            </div>

            <div className="mt-6 lg:mt-0 lg:flex-shrink-0">
              {!isSubscribed ? (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex max-w-md mx-auto lg:mx-0"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-background border border-border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-brand-violet text-sm"
                    required
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-gradient rounded-l-none flex items-center space-x-2 text-sm"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center lg:justify-start text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg py-3 px-6"
                >
                  <span className="text-sm">✓ Thanks for subscribing!</span>
                </motion.div>
              )}
              <p className="text-xs text-foreground/60 mt-2 text-center lg:text-left">
                No spam, unsubscribe at any time.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-background/50">
        <div className="container mx-auto container-padding py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-sm text-foreground/60">
              © 2024 TheTechnicalBros. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6">
              {footerLinks.legal.slice(0, 3).map((link, index) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm text-foreground/60 hover:text-foreground transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Powered By */}
            <div className="flex items-center space-x-2 text-sm text-foreground/60">
              <span>Built with</span>
              <span className="text-red-400">♥</span>
              <span>by TheTechnicalBros</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
