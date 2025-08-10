import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Users,
  TrendingUp,
  Clock,
} from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  client: string;
  problem: string;
  solution: string;
  outcome: string;
  metrics: {
    label: string;
    value: string;
  }[];
  testimonial?: {
    text: string;
    author: string;
    role: string;
  };
}

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");

  const projects: Project[] = [
    {
      id: 1,
      title: "AI-Powered E-commerce Platform",
      category: "AI",
      description:
        "Custom AI recommendation engine that increased sales by 40%",
      image: "/api/placeholder/600/400",
      tags: ["AI", "E-commerce", "React"],
      client: "TechStore Inc.",
      problem:
        "Low conversion rates and poor product discovery on their e-commerce platform.",
      solution:
        "Implemented an AI-powered recommendation system with personalized product suggestions and intelligent search.",
      outcome:
        "Increased conversion rates by 40% and average order value by 25% within 3 months.",
      metrics: [
        { label: "Conversion Rate Increase", value: "40%" },
        { label: "Revenue Growth", value: "25%" },
        { label: "User Engagement", value: "60%" },
      ],
      testimonial: {
        text: "TheTechnicalBros transformed our e-commerce platform. The AI recommendations are incredible!",
        author: "Sarah Johnson",
        role: "CEO, TechStore Inc.",
      },
    },
    {
      id: 2,
      title: "Corporate Dashboard Analytics",
      category: "Web",
      description:
        "Real-time business intelligence dashboard for enterprise clients",
      image: "/api/placeholder/600/400",
      tags: ["Dashboard", "Analytics", "React"],
      client: "Global Corp",
      problem:
        "Scattered data sources and lack of real-time insights for decision making.",
      solution:
        "Built a comprehensive dashboard integrating multiple data sources with real-time analytics.",
      outcome:
        "Reduced reporting time by 80% and improved decision-making speed across all departments.",
      metrics: [
        { label: "Reporting Time Saved", value: "80%" },
        { label: "Data Sources Integrated", value: "12" },
        { label: "User Adoption", value: "95%" },
      ],
    },
    {
      id: 3,
      title: "Digital Marketing Campaign",
      category: "Marketing",
      description:
        "Multi-channel marketing strategy that tripled lead generation",
      image: "/api/placeholder/600/400",
      tags: ["SEO", "PPC", "Content"],
      client: "StartupXYZ",
      problem:
        "Poor online visibility and low lead generation for a growing startup.",
      solution:
        "Comprehensive digital marketing strategy including SEO, PPC campaigns, and content marketing.",
      outcome:
        "Tripled qualified leads and achieved 300% ROI on marketing spend within 6 months.",
      metrics: [
        { label: "Lead Generation", value: "300%" },
        { label: "ROI", value: "300%" },
        { label: "Organic Traffic", value: "250%" },
      ],
    },
    {
      id: 4,
      title: "AI Chatbot Integration",
      category: "AI",
      description: "Custom AI chatbot that reduced support tickets by 60%",
      image: "/api/placeholder/600/400",
      tags: ["AI", "Chatbot", "Customer Service"],
      client: "ServicePro",
      problem: "Overwhelming customer support tickets and long response times.",
      solution:
        "Developed an intelligent chatbot with natural language processing for automated customer support.",
      outcome:
        "Reduced support tickets by 60% and improved customer satisfaction scores by 45%.",
      metrics: [
        { label: "Ticket Reduction", value: "60%" },
        { label: "Response Time", value: "90%" },
        { label: "Customer Satisfaction", value: "45%" },
      ],
    },
    {
      id: 5,
      title: "Modern Web Application",
      category: "Web",
      description: "Full-stack web application with modern UI/UX design",
      image: "/api/placeholder/600/400",
      tags: ["React", "Node.js", "UI/UX"],
      client: "InnovateCorp",
      problem:
        "Outdated web application with poor user experience and slow performance.",
      solution:
        "Complete redesign and rebuild using modern technologies with focus on performance and UX.",
      outcome:
        "Improved page load times by 70% and increased user engagement by 85%.",
      metrics: [
        { label: "Load Time Improvement", value: "70%" },
        { label: "User Engagement", value: "85%" },
        { label: "Bounce Rate Reduction", value: "50%" },
      ],
    },
    {
      id: 6,
      title: "Data Visualization Platform",
      category: "Analytics",
      description:
        "Interactive data visualization platform for complex datasets",
      image: "/api/placeholder/600/400",
      tags: ["D3.js", "Python", "Analytics"],
      client: "DataInsights Ltd.",
      problem:
        "Complex data that was difficult to interpret and share across teams.",
      solution:
        "Created an interactive visualization platform with custom charts and real-time data updates.",
      outcome:
        "Improved data comprehension by 90% and reduced analysis time by 65%.",
      metrics: [
        { label: "Data Comprehension", value: "90%" },
        { label: "Analysis Time Saved", value: "65%" },
        { label: "Team Adoption", value: "100%" },
      ],
    },
  ];

  const categories = ["All", "AI", "Web", "Marketing", "Analytics"];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-muted/30">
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
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Trusted by 50+ clients — delivering websites, AI agents, and growth
            tools that drive real results.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-brand-violet text-white shadow-lg shadow-brand-violet/25"
                  : "bg-card border border-border text-foreground/70 hover:text-foreground hover:border-brand-violet/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-card border border-border rounded-xl overflow-hidden cursor-pointer hover:border-brand-violet/50 transition-all duration-300"
                onClick={() => openModal(project)}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-brand-indigo/20 to-brand-violet/20 flex items-center justify-center">
                    <div className="text-6xl opacity-20">💻</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-white/20 backdrop-blur text-white rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-1 text-xs font-medium bg-brand-violet/10 text-brand-violet rounded-full">
                      {project.category}
                    </span>
                    <ExternalLink className="w-4 h-4 text-foreground/50 group-hover:text-brand-violet transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="bg-card border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h3 className="text-2xl font-bold text-gradient">
                    {selectedProject.title}
                  </h3>
                  <p className="text-foreground/70">{selectedProject.client}</p>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-muted rounded-lg transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-8">
                {/* Project Image */}
                <div className="w-full h-64 bg-gradient-to-br from-brand-indigo/20 to-brand-violet/20 rounded-xl flex items-center justify-center">
                  <div className="text-8xl opacity-20">💻</div>
                </div>

                {/* Problem, Solution, Outcome */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 flex items-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      Problem
                    </h4>
                    <p className="text-foreground/70 leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 flex items-center">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                      Solution
                    </h4>
                    <p className="text-foreground/70 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      Outcome
                    </h4>
                    <p className="text-foreground/70 leading-relaxed">
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div>
                  <h4 className="font-semibold text-lg mb-4">Key Results</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {selectedProject.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="bg-muted/50 rounded-lg p-4 text-center"
                      >
                        <div className="text-2xl font-bold text-gradient mb-1">
                          {metric.value}
                        </div>
                        <div className="text-sm text-foreground/70">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                {selectedProject.testimonial && (
                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-lg italic mb-4 mt-4">
                      "{selectedProject.testimonial.text}"
                    </blockquote>
                    <div>
                      <div className="font-semibold">
                        {selectedProject.testimonial.author}
                      </div>
                      <div className="text-foreground/70 text-sm">
                        {selectedProject.testimonial.role}
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-gradient flex-1"
                  >
                    Get Something Like This
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 border border-border rounded-lg hover:bg-muted transition-colors duration-200 flex-1"
                  >
                    View Full Case Study
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
