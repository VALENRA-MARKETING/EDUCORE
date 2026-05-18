import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useSpring } from 'framer-motion';
import { 
  BookOpen, 
  Download, 
  Star, 
  Zap, 
  Layers, 
  PenTool, 
  Cpu, 
  ChevronRight, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  FileText,
  Users,
  Award
} from 'lucide-react';

// --- Global Styles & Constants ---
const THEME = {
  colors: {
    bg: "bg-slate-950",
    primary: "text-blue-400",
    primaryGlow: "shadow-[0_0_20px_rgba(96,165,250,0.5)]",
    secondary: "text-purple-400",
    glass: "bg-white/5 backdrop-blur-xl border border-white/10",
    glassHover: "hover:bg-white/10 hover:border-white/20",
    text: "text-slate-100",
    textMuted: "text-slate-400",
  }
};

// --- Utility Components ---

const MagneticButton = ({ children, className, onClick }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - left - width / 2) * 0.3;
    const y = (clientY - top - height / 2) * 0.3;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const { x, y } = position;
  
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

const GlowCard = ({ children, className = "" }) => {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-75 blur transition duration-500 group-hover:duration-200" />
      <div className="relative h-full bg-slate-900 rounded-2xl p-6 border border-white/10 overflow-hidden">
        {children}
      </div>
    </div>
  );
};

// --- Sections ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Notes", href: "#notes" },
    { name: "Classes", href: "#classes" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg">E</span>
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            EduCore
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <MagneticButton className="px-5 py-2 bg-white text-slate-950 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors">
            Get Started
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-300 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-slate-950">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div style={{ y: y2 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v2.0 Now Live
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6"
          >
            EduCore — <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient-x">
              The Future of
            </span>
            <br />
            Smart Learning
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed"
          >
            Premium notes, study materials, PDFs, and exam preparation for Classes 9–12. Experience education reimagined with AI-powered insights.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all flex items-center gap-2">
              Explore Notes <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-semibold backdrop-blur-sm transition-all">
              Start Learning
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 flex items-center gap-8"
          >
            <div>
              <div className="text-3xl font-bold text-white">1000+</div>
              <div className="text-sm text-slate-500">Notes</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-white">50K+</div>
              <div className="text-sm text-slate-500">Students</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-white">99%</div>
              <div className="text-sm text-slate-500">Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 grid grid-cols-2 gap-4">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="space-y-4 mt-12"
            >
              <div className="w-full aspect-[3/4] bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-white/10 backdrop-blur-sm p-4 flex flex-col justify-end">
                 <div className="h-2 w-12 bg-white/20 rounded mb-2" />
                 <div className="h-2 w-24 bg-white/20 rounded" />
              </div>
              <div className="w-full aspect-square bg-slate-800/50 rounded-2xl border border-white/10 backdrop-blur-sm p-4 flex items-center justify-center">
                <FileText className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="space-y-4"
            >
              <div className="w-full aspect-square bg-slate-800/50 rounded-2xl border border-white/10 backdrop-blur-sm p-4 flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-purple-400 opacity-50" />
              </div>
              <div className="w-full aspect-[3/4] bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-2xl border border-white/10 backdrop-blur-sm p-4 flex flex-col justify-end">
                 <div className="h-2 w-12 bg-white/20 rounded mb-2" />
                 <div className="h-2 w-24 bg-white/20 rounded" />
              </div>
            </motion.div>
          </div>
          
          {/* Decorative glowing orbs behind cards */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 blur-[100px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <BookOpen className="w-6 h-6" />, title: "High Quality Notes", desc: "Curated by top educators and toppers." },
    { icon: <Download className="w-6 h-6" />, title: "Fast PDF Downloads", desc: "Instant access to all materials." },
    { icon: <Zap className="w-6 h-6" />, title: "Exam-Oriented Content", desc: "Focused strictly on syllabus & patterns." },
    { icon: <Layers className="w-6 h-6" />, title: "Formula Sheets", desc: "Quick revision cards for last minute prep." },
    { icon: <PenTool className="w-6 h-6" />, title: "Handwritten Notes", desc: "Digital copies of best handwritten work." },
    { icon: <Cpu className="w-6 h-6" />, title: "AI Powered Learning", desc: "Smart recommendations for your weak areas." },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose <span className="text-blue-400">EduCore</span>?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">We combine technology with pedagogy to deliver an unmatched learning experience.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlowCard className="h-full">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SubjectCard = ({ subject, icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -5 }}
    className="group relative"
  >
    <div className={`absolute -inset-0.5 bg-gradient-to-r ${color} rounded-2xl opacity-0 group-hover:opacity-70 blur transition duration-500`} />
    <div className="relative bg-slate-900 rounded-2xl p-8 border border-white/10 h-full flex flex-col items-center text-center hover:bg-slate-800/50 transition-colors">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-6 shadow-lg`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{subject}</h3>
      <p className="text-slate-400 text-sm mb-6">Comprehensive notes & important questions.</p>
      <button className="mt-auto px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors flex items-center gap-2">
        <Download className="w-4 h-4" /> Download PDF
      </button>
    </div>
  </motion.div>
);

const NotesSection = () => {
  const subjects = [
    { subject: "Physics", icon: <Zap />, color: "from-orange-500 to-red-500" },
    { subject: "Chemistry", icon: <Layers />, color: "from-blue-500 to-cyan-500" },
    { subject: "Mathematics", icon: <PenTool />, color: "from-purple-500 to-pink-500" },
    { subject: "Biology", icon: <Cpu />, color: "from-green-500 to-emerald-500" },
    { subject: "English", icon: <BookOpen />, color: "from-yellow-500 to-orange-500" },
    { subject: "Computer Science", icon: <FileText />, color: "from-indigo-500 to-blue-500" },
  ];

  return (
    <section id="notes" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Subject <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Notes</span></h2>
            <p className="text-slate-400 max-w-md">Explore our vast library of premium study materials tailored for your success.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors mt-4 md:mt-0">
            View All Subjects <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((s, i) => (
            <SubjectCard key={i} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ClassSection = () => {
  const classes = [
    { grade: "9", title: "Foundation", desc: "Build your basics strong.", color: "from-emerald-400 to-cyan-400" },
    { grade: "10", title: "Board Prep", desc: "Crush your first big exam.", color: "from-blue-400 to-indigo-400" },
    { grade: "11", title: "Advanced", desc: "Dive deep into concepts.", color: "from-purple-400 to-pink-400" },
    { grade: "12", title: "Mastery", desc: "Ace the boards & entrances.", color: "from-orange-400 to-red-400" },
  ];

  return (
    <section id="classes" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Select Your <span className="text-purple-400">Class</span></h2>
          <p className="text-slate-400">Personalized content for every stage of your journey.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((cls, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/0 rounded-2xl transform transition-transform group-hover:scale-105 duration-300" />
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full flex flex-col items-center text-center group-hover:border-white/20 transition-colors">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${cls.color} flex items-center justify-center text-3xl font-bold text-white mb-6 shadow-lg`}>
                  {cls.grade}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Class {cls.grade}</h3>
                <p className="text-slate-400 text-sm mb-6">{cls.desc}</p>
                <div className="mt-auto w-full">
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ delay: 0.5, duration: 1 }}
                      className={`h-full bg-gradient-to-r ${cls.color}`} 
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Riya Sharma", role: "Class 12 Student", text: "EduCore completely changed how I study. The notes are crisp and the PDFs are super easy to download.", stars: 5 },
    { name: "Amit Patel", role: "Class 10 Student", text: "The best platform for board prep. I love the formula sheets for last minute revision!", stars: 5 },
    { name: "Priya Singh", role: "Class 11 Student", text: "Finally, a website that looks good and works even better. The AI recommendations are spot on.", stars: 4 },
  ];

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Student <span className="text-blue-400">Stories</span></h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 relative"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} className={`w-4 h-4 ${si < t.stars ? "text-yellow-400 fill-yellow-400" : "text-slate-600"}`} />
                ))}
              </div>
              <p className="text-slate-300 mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-sm">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-950 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg">E</span>
              </div>
              <span className="text-white">EduCore</span>
            </a>
            <p className="text-slate-400 max-w-sm mb-6">
              The future of education is here. Premium notes, AI-powered learning, and a community of achievers.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white/10 hover:text-white transition-colors">
                  <span className="text-xs">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
           