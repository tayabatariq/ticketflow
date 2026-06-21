import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";

// 3D Card Component
const Card3D = ({ children, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Scroll Reveal Component
const ScrollReveal = ({ children, delay = 0, direction = "up" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
      x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: [0.22, 0.68, 0, 1.2],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
};

// Navbar
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-950/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">TF</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">TicketFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Services", "About Us", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default function Show() {
  const features = [
    {
      icon: "🏢",
      title: "Multi-Vendor Support",
      desc: "Each company gets its own isolated workspace. Data never bleeds across tenants.",
      color: "from-indigo-500/20 to-indigo-600/5",
      border: "border-indigo-500/20",
    },
    {
      icon: "🎫",
      title: "Smart Ticket Routing",
      desc: "Vendors assign tickets to the right staff. Track status from open to resolved in real time.",
      color: "from-purple-500/20 to-purple-600/5",
      border: "border-purple-500/20",
    },
    {
      icon: "💬",
      title: "Real-Time Chat",
      desc: "Customers and staff communicate instantly via Socket.io — no page refresh needed.",
      color: "from-blue-500/20 to-blue-600/5",
      border: "border-blue-500/20",
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      desc: "Resolution rates, response times, and staff performance — all in one place.",
      color: "from-teal-500/20 to-teal-600/5",
      border: "border-teal-500/20",
    },
    {
      icon: "📧",
      title: "Automated Emails",
      desc: "Customers get instant email notifications when their ticket is resolved.",
      color: "from-green-500/20 to-green-600/5",
      border: "border-green-500/20",
    },
    {
      icon: "🔐",
      title: "Role-Based Access",
      desc: "Super Admin, Vendor, Staff, Customer — every role sees exactly what they need.",
      color: "from-orange-500/20 to-orange-600/5",
      border: "border-orange-500/20",
    },
  ];

  const roles = [
    {
      role: "Super Admin",
      color: "from-purple-600 to-purple-800",
      glow: "shadow-purple-500/30",
      abilities: [
        "Approve or reject vendor registrations",
        "Monitor all tickets across all companies",
        "Add, edit, delete vendors and staff",
        "View platform-wide analytics",
      ],
    },
    {
      role: "Vendor",
      color: "from-blue-600 to-blue-800",
      glow: "shadow-blue-500/30",
      abilities: [
        "Manage support staff team",
        "Assign tickets to staff members",
        "Track staff performance metrics",
        "View company-specific analytics",
      ],
    },
    {
      role: "Staff",
      color: "from-orange-600 to-orange-800",
      glow: "shadow-orange-500/30",
      abilities: [
        "View and manage assigned tickets",
        "Update ticket status in real-time",
        "Live chat with customers",
        "Receive instant notifications",
      ],
    },
    {
      role: "Customer",
      color: "from-green-600 to-green-800",
      glow: "shadow-green-500/30",
      abilities: [
        "Submit support tickets easily",
        "Track ticket status in real-time",
        "Live chat with support staff",
        "Receive email on resolution",
      ],
    },
  ];

  const stats = [
    { value: "4", label: "User Roles" },
    { value: "∞", label: "Vendors Supported" },
    { value: "100%", label: "Data Isolated" },
    { value: "0ms", label: "Real-time Delay" },
  ];

  return (
    <div className="bg-gray-950 min-h-screen text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-3xl"></div>

          {/* Grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(rgba(99,102,241,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.15) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          ></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 text-sm text-indigo-300 font-medium mb-8"
          >
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
            Multi-Vendor Support Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none"
          >
            <span className="text-white">Support that</span>
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              scales with you
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            One platform, multiple companies. TicketFlow lets vendors run their
            entire customer support operation — with real-time chat, automated emails,
            and role-based access control.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <Link
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 text-base"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="border border-white/10 hover:border-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white/5 text-base"
            >
              Sign In →
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 border border-gray-700 rounded-full flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-indigo-500 rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-indigo-400 text-sm font-semibold tracking-widest uppercase mb-4">
                Features
              </p>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                Everything you need
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Built for teams that take customer support seriously.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.1}>
                <Card3D className="h-full">
                  <div
                    className={`h-full bg-gradient-to-br ${feature.color} border ${feature.border} rounded-2xl p-7 hover:border-opacity-50 transition-all duration-300 cursor-default`}
                    style={{ transform: "translateZ(20px)" }}
                  >
                    <div className="text-3xl mb-4">{feature.icon}</div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="services" className="py-32 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-4">
                Role-Based Access
              </p>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                One platform,
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  four roles
                </span>
              </h2>
              <p className="text-gray-400 text-lg">
                Every user sees exactly what they need — nothing more, nothing less.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {roles.map((item, i) => (
              <ScrollReveal
                key={item.role}
                delay={i * 0.1}
                direction={i % 2 === 0 ? "left" : "right"}
              >
                <Card3D>
                  <div
                    className={`bg-gray-900 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300`}
                    style={{ transform: "translateZ(10px)" }}
                  >
                    <div className={`bg-gradient-to-r ${item.color} p-6 shadow-lg ${item.glow}`}>
                      <h3 className="text-white font-bold text-xl">{item.role}</h3>
                    </div>
                    <div className="p-6 space-y-3">
                      {item.abilities.map((ability) => (
                        <div key={ability} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center mt-0.5 shrink-0">
                            <svg className="w-3 h-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-400 text-sm">{ability}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <div className="relative bg-gradient-to-br from-indigo-900/50 to-purple-900/30 border border-indigo-500/20 rounded-3xl p-16 overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                  Ready to get started?
                </h2>
                <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
                  Join TicketFlow today and transform your customer support experience.
                </p>
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  <Link
                    to="/register"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 text-base"
                  >
                    Create Free Account
                  </Link>
                  <Link
                    to="/register-vendor"
                    className="border border-white/10 hover:border-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white/5 text-base"
                  >
                    Register as Vendor
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">TF</span>
            </div>
            <span className="text-white font-bold">TicketFlow</span>
          </div>
          <p className="text-gray-600 text-sm">© 2026 TicketFlow. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-gray-500 hover:text-white text-sm transition-colors">Login</Link>
            <Link to="/register" className="text-gray-500 hover:text-white text-sm transition-colors">Register</Link>
            <Link to="/register-vendor" className="text-gray-500 hover:text-white text-sm transition-colors">Vendors</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}