import { motion } from "framer-motion";
import {
  Zap,
  Brain,
  MessageSquare,
  BarChart3,
  FileText,
  Calendar,
  ExternalLink,
  Star,
  Users,
  ArrowRight,
} from "lucide-react";

const AITools = () => {
  const tools = [
    {
      id: 1,
      name: "SmartChat AI",
      description:
        "Intelligent customer service chatbot that handles 90% of inquiries automatically.",
      icon: MessageSquare,
      features: [
        "Natural Language Processing",
        "24/7 Customer Support",
        "Multi-language Support",
        "CRM Integration",
      ],
      integrations: ["Slack", "WhatsApp", "Telegram", "Website"],
      users: "10,000+",
      rating: 4.9,
      category: "Customer Service",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      name: "DataInsight Pro",
      description:
        "Advanced analytics platform that transforms raw data into actionable business insights.",
      icon: BarChart3,
      features: [
        "Real-time Analytics",
        "Custom Dashboards",
        "Predictive Modeling",
        "Export Reports",
      ],
      integrations: ["Google Analytics", "Shopify", "HubSpot", "Salesforce"],
      users: "5,000+",
      rating: 4.8,
      category: "Analytics",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      name: "ContentGen AI",
      description:
        "AI-powered content creation tool for blogs, social media, and marketing materials.",
      icon: FileText,
      features: [
        "SEO Optimization",
        "Multi-format Content",
        "Brand Voice Training",
        "Plagiarism Check",
      ],
      integrations: ["WordPress", "LinkedIn", "Twitter", "Facebook"],
      users: "15,000+",
      rating: 4.7,
      category: "Content Creation",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      name: "ScheduleBot",
      description:
        "Smart scheduling assistant that coordinates meetings and manages calendars automatically.",
      icon: Calendar,
      features: [
        "Smart Scheduling",
        "Time Zone Management",
        "Meeting Preparation",
        "Follow-up Automation",
      ],
      integrations: ["Google Calendar", "Outlook", "Zoom", "Teams"],
      users: "8,000+",
      rating: 4.9,
      category: "Productivity",
      color: "from-orange-500 to-red-500",
    },
    {
      id: 5,
      name: "TrendAnalyzer",
      description:
        "Market intelligence tool that predicts trends and identifies business opportunities.",
      icon: Brain,
      features: [
        "Trend Prediction",
        "Market Analysis",
        "Competitor Tracking",
        "Opportunity Alerts",
      ],
      integrations: [
        "Google Trends",
        "Social Media APIs",
        "News APIs",
        "Stock APIs",
      ],
      users: "3,000+",
      rating: 4.8,
      category: "Market Intelligence",
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: 6,
      name: "WorkflowAI",
      description:
        "Intelligent automation platform that streamlines repetitive business processes.",
      icon: Zap,
      features: [
        "Process Automation",
        "Workflow Designer",
        "Task Scheduling",
        "Performance Monitoring",
      ],
      integrations: [
        "Zapier",
        "Microsoft Power Automate",
        "Google Workspace",
        "Slack",
      ],
      users: "12,000+",
      rating: 4.9,
      category: "Automation",
      color: "from-yellow-500 to-orange-500",
    },
  ];

  const integrationLogos = [
    { name: "Google Workspace", icon: "🔗" },
    { name: "Zapier", icon: "⚡" },
    { name: "Slack", icon: "💬" },
    { name: "CRM", icon: "📊" },
    { name: "Shopify", icon: "🛒" },
    { name: "HubSpot", icon: "🎯" },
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
    <section id="tools" className="py-20 lg:py-32 bg-muted/30">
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
            AI <span className="text-gradient">Tools & Apps</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed mb-8">
            Powerful AI-driven tools and applications designed to automate
            workflows, boost productivity, and drive business growth.
          </p>

          {/* Integration Badges */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {integrationLogos.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-full hover:border-brand-violet/50 transition-all duration-300"
              >
                <span className="text-xl">{integration.icon}</span>
                <span className="text-sm font-medium">{integration.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tools.map((tool, index) => {
            const IconComponent = tool.icon;
            return (
              <motion.div
                key={tool.id}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group bg-card border border-border rounded-xl p-6 hover:border-brand-violet/50 transition-all duration-300 relative overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-violet/5 to-brand-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tool.color} p-3 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-full h-full text-white" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-yellow-400 mb-1">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        <span className="text-sm font-medium">
                          {tool.rating}
                        </span>
                      </div>
                      <div className="flex items-center text-foreground/60 text-xs">
                        <Users className="w-3 h-3 mr-1" />
                        <span>{tool.users}</span>
                      </div>
                    </div>
                  </div>

                  {/* Category and Title */}
                  <div className="mb-4">
                    <span className="px-2 py-1 text-xs font-medium bg-brand-violet/10 text-brand-violet rounded-full">
                      {tool.category}
                    </span>
                    <h3 className="text-lg font-semibold mt-3 mb-2 group-hover:text-gradient transition-all duration-300">
                      {tool.name}
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-medium text-sm mb-3 text-foreground/80">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {tool.features
                        .slice(0, 3)
                        .map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-start text-sm text-foreground/70"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-violet rounded-full mt-2 mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                    </ul>
                  </div>

                  {/* Integrations */}
                  <div className="mb-6">
                    <h4 className="font-medium text-sm mb-3 text-foreground/80">
                      Integrations:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {tool.integrations.map(
                        (integration, integrationIndex) => (
                          <span
                            key={integrationIndex}
                            className="px-2 py-1 text-xs bg-muted text-foreground/60 rounded border"
                          >
                            {integration}
                          </span>
                        ),
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-gradient-brand text-white font-medium py-2 px-4 rounded-lg text-sm hover:shadow-lg hover:shadow-brand-violet/25 transition-all duration-300 flex items-center justify-center space-x-1"
                    >
                      <span>Launch Tool</span>
                      <ExternalLink className="w-3 h-3" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-border rounded-lg hover:border-brand-violet/50 transition-all duration-300 text-sm font-medium"
                    >
                      Learn More
                    </motion.button>
                  </div>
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
          className="text-center mt-16 p-8 bg-gradient-to-r from-brand-indigo/10 via-brand-violet/10 to-brand-magenta/10 rounded-2xl border border-brand-violet/20"
        >
          <h3 className="text-2xl font-bold mb-4">
            Need a <span className="text-gradient">Custom AI Solution?</span>
          </h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Our tools are just the beginning. We create custom AI applications
            tailored to your specific business needs and workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gradient flex items-center space-x-2"
            >
              <span>Request Custom Tool</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-brand-violet text-brand-violet hover:bg-brand-violet hover:text-white font-medium py-3 px-6 rounded-lg transition-all duration-300"
            >
              View All Tools
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AITools;
