import { motion } from "framer-motion";
import { useState } from "react";
import {
  Brain,
  Globe,
  TrendingUp,
  BarChart3,
  Zap,
  Users,
  ArrowRight,
  X,
} from "lucide-react";

const Services = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    service: "",
    budget: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let message = `Hi, I'm interested in your services! Here are my details:\n\n`;
    message += `Name: ${formData.name}\n`;
    message += `Company: ${formData.company}\n`;
    message += `Service Needed: ${formData.service}\n`;
    message += `Budget: ${formData.budget}\n\n`;
    message += `I found you through your website thetechnicalbros.com`;

    // Encode message for URL
    let encodedMessage = encodeURIComponent(message);

    // WhatsApp link
    let whatsappUrl = "https://wa.me/2349035866010?text=" + encodedMessage;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, "_blank");

    // Close form and reset
    setShowForm(false);
    setFormData({ name: "", company: "", service: "", budget: "" });
  };
  const services = [
    {
      icon: Brain,
      title: "Custom AI Solutions",
      description:
        "AI agents, automation, and intelligent systems that streamline your business processes and boost productivity.",
      tags: ["AI", "Automation"],
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: Globe,
      title: "Website Design & Development",
      description:
        "Responsive, SEO-ready websites that convert visitors into customers and grow your online presence.",
      tags: ["Web", "SEO"],
      color: "from-purple-500 to-violet-600",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing & SEO",
      description:
        "Paid ads, content strategy, and brand development that drives traffic and increases conversions.",
      tags: ["Marketing", "Growth"],
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: BarChart3,
      title: "Data Analysis & BI",
      description:
        "Interactive dashboards and business intelligence solutions that turn your data into actionable insights.",
      tags: ["Analytics", "BI"],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Zap,
      title: "AI Tools & Productivity Apps",
      description:
        "Custom SaaS solutions and integrations that automate workflows and enhance team productivity.",
      tags: ["SaaS", "Tools"],
      color: "from-yellow-500 to-orange-600",
    },
    {
      icon: Users,
      title: "Training & Career Development",
      description:
        "Professional webinars, conferences, and trainee programs to upskill your team in modern tech.",
      tags: ["Training", "Career"],
      color: "from-cyan-500 to-blue-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            From AI-powered solutions to digital marketing, we provide
            comprehensive services that help businesses leverage technology for
            growth and success.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-card border border-border rounded-xl p-8 hover:border-brand-violet/50 transition-all duration-300 overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/5 to-brand-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 relative">
                    <div
                      className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} p-4 mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-full h-full text-white" />
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-medium bg-brand-violet/10 text-brand-violet rounded-full border border-brand-violet/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-4 group-hover:text-gradient transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="flex items-center text-brand-violet font-medium group-hover:text-brand-magenta transition-colors duration-300">
                    <span className="mr-2">Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-magenta p-[1px]">
                  <div className="w-full h-full rounded-xl bg-card" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="btn-gradient inline-flex items-center space-x-2"
          >
            <span>Get Started Today</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
