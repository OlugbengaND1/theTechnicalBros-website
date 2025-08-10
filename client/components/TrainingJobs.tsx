import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  BookOpen,
  Briefcase,
  ChevronRight,
  Clock,
  MapPin,
  Star,
} from "lucide-react";

const TrainingJobs = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "AI for Business: Practical Applications",
      date: "March 15, 2024",
      time: "2:00 PM - 4:00 PM",
      type: "Webinar",
      attendees: 245,
      rating: 4.9,
      description:
        "Learn how to implement AI solutions in your business processes.",
    },
    {
      id: 2,
      title: "Modern Web Development Bootcamp",
      date: "March 22, 2024",
      time: "10:00 AM - 6:00 PM",
      type: "Workshop",
      attendees: 50,
      rating: 4.8,
      description:
        "Intensive hands-on workshop covering React, TypeScript, and modern tools.",
    },
    {
      id: 3,
      title: "Digital Marketing Mastery Conference",
      date: "April 5, 2024",
      time: "9:00 AM - 5:00 PM",
      type: "Conference",
      attendees: 500,
      rating: 4.9,
      description:
        "Annual conference featuring industry leaders and latest marketing trends.",
    },
  ];

  const jobPositions = [
    {
      id: 1,
      title: "Frontend Developer Trainee",
      department: "Development",
      location: "Remote",
      type: "Trainee Program",
      duration: "6 months",
      description:
        "Learn React, TypeScript, and modern frontend development practices.",
      requirements: [
        "Basic JavaScript knowledge",
        "Eagerness to learn",
        "Problem-solving skills",
      ],
    },
    {
      id: 2,
      title: "AI/ML Engineer Intern",
      department: "AI/ML",
      location: "Lagos, Nigeria",
      type: "Internship",
      duration: "3-6 months",
      description:
        "Work on cutting-edge AI projects and learn machine learning fundamentals.",
      requirements: [
        "Python knowledge",
        "Math/Statistics background",
        "Research mindset",
      ],
    },
    {
      id: 3,
      title: "Digital Marketing Associate",
      department: "Marketing",
      location: "Hybrid",
      type: "Full-time",
      duration: "Permanent",
      description:
        "Join our marketing team to help businesses grow their online presence.",
      requirements: [
        "Marketing degree/experience",
        "Social media savvy",
        "Creative mindset",
      ],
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
    <section id="training" className="py-20 lg:py-32 bg-background">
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
            <span className="text-gradient">Training</span> & Career Development
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Advance your career with our professional training programs,
            webinars, and job opportunities. Join a community of tech
            professionals committed to continuous learning.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Training Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <BookOpen className="w-8 h-8 text-brand-violet mr-3" />
              <h3 className="text-2xl font-bold">Upcoming Training Events</h3>
            </div>

            <div className="space-y-6">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  className="bg-card border border-border rounded-xl p-6 hover:border-brand-violet/50 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 text-xs font-medium bg-brand-violet/10 text-brand-violet rounded-full">
                          {event.type}
                        </span>
                        <div className="flex items-center text-yellow-400">
                          <Star className="w-4 h-4 fill-current mr-1" />
                          <span className="text-sm font-medium">
                            {event.rating}
                          </span>
                        </div>
                      </div>
                      <h4 className="font-semibold text-lg mb-2 group-hover:text-gradient transition-all duration-300">
                        {event.title}
                      </h4>
                      <p className="text-foreground/70 text-sm mb-3">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-foreground/60">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {event.attendees} registered
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Online
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-brand text-white font-medium py-3 px-4 rounded-lg hover:shadow-lg hover:shadow-brand-violet/25 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Register Now</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gradient"
              >
                View All Events
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Jobs Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <Briefcase className="w-8 h-8 text-brand-violet mr-3" />
              <h3 className="text-2xl font-bold">Career Opportunities</h3>
            </div>

            <div className="space-y-6">
              {jobPositions.map((job, index) => (
                <motion.div
                  key={job.id}
                  variants={itemVariants}
                  className="bg-card border border-border rounded-xl p-6 hover:border-brand-violet/50 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            job.type === "Trainee Program"
                              ? "bg-blue-500/10 text-blue-500"
                              : job.type === "Internship"
                                ? "bg-green-500/10 text-green-500"
                                : "bg-purple-500/10 text-purple-500"
                          }`}
                        >
                          {job.type}
                        </span>
                        <span className="px-2 py-1 text-xs bg-muted text-foreground/60 rounded">
                          {job.department}
                        </span>
                      </div>
                      <h4 className="font-semibold text-lg mb-2 group-hover:text-gradient transition-all duration-300">
                        {job.title}
                      </h4>
                      <p className="text-foreground/70 text-sm mb-3">
                        {job.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-foreground/60">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {job.duration}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="font-medium mb-2">Requirements:</h5>
                    <ul className="text-sm text-foreground/70 space-y-1">
                      {job.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-brand-violet rounded-full mt-2 mr-3 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full border border-brand-violet text-brand-violet font-medium py-3 px-4 rounded-lg hover:bg-brand-violet hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Apply Now</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-border hover:border-brand-violet text-foreground hover:text-brand-violet font-medium py-3 px-6 rounded-lg transition-all duration-300"
              >
                View All Jobs
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-brand-indigo/10 via-brand-violet/10 to-brand-magenta/10 rounded-2xl border border-brand-violet/20"
        >
          <h3 className="text-2xl font-bold mb-4">
            Ready to <span className="text-gradient">Advance Your Career?</span>
          </h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Join our community of tech professionals and access exclusive
            training opportunities, networking events, and career development
            resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gradient"
            >
              Browse Training Programs
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-brand-violet text-brand-violet hover:bg-brand-violet hover:text-white font-medium py-3 px-6 rounded-lg transition-all duration-300"
            >
              Explore Career Opportunities
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainingJobs;
