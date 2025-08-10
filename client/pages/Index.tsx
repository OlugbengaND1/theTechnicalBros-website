import { useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import TrainingJobs from "../components/TrainingJobs";
import AITools from "../components/AITools";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => {
  useEffect(() => {
    // Remove any existing theme classes to use default bright theme
    document.documentElement.classList.remove("dark", "light");

    // Update document title and meta description
    document.title =
      "TheTechnicalBros | AI Solutions, Web Development & Digital Marketing";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Transform your business with custom AI solutions, stunning websites, and growth-driven digital marketing. Trusted by 50+ clients worldwide.",
      );
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content =
        "Transform your business with custom AI solutions, stunning websites, and growth-driven digital marketing. Trusted by 50+ clients worldwide.";
      document.head.appendChild(newMeta);
    }

    // Add JSON-LD structured data
    const jsonLD = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "TheTechnicalBros",
      url: "https://thetechnicalbros.com",
      logo: "https://thetechnicalbros.com/logo.png",
      description:
        "Custom AI solutions, web development, and digital marketing services",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+234-903-586-6010",
        contactType: "customer service",
        email: "info@thetechnicalbros.com",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "Nigeria",
      },
      sameAs: [
        "https://linkedin.com/company/thetechnicalbros",
        "https://instagram.com/thetechnicalbros",
      ],
      service: [
        {
          "@type": "Service",
          name: "Custom AI Solutions",
          description: "AI agents, automation, and intelligent systems",
        },
        {
          "@type": "Service",
          name: "Website Development",
          description: "Responsive, SEO-ready websites",
        },
        {
          "@type": "Service",
          name: "Digital Marketing",
          description: "Paid ads, content strategy, and brand development",
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLD);
    document.head.appendChild(script);

    // Cleanup function
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-brand-violet text-white px-4 py-2 rounded-lg"
      >
        Skip to main content
      </a>

      <Header />

      <div id="main-content">
        <Hero />
        <Services />
        <Portfolio />
        <AITools />
        <TrainingJobs />
        <Contact />
      </div>

      <Footer />
    </main>
  );
};

export default Index;
