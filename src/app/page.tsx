"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Menu, X, Phone, Mail, MapPin, ChevronRight,
  Award, BookOpen, Users, Trophy, Star, CheckCircle,
  ArrowRight, Download, MessageCircle, Calendar, Clock,
  GraduationCap, Monitor, Bus, Shield, Globe,
  Dumbbell, Heart, Lightbulb, Target,
  ExternalLink, Microscope, Cpu, ChevronDown,
} from "lucide-react";

// ─── HOOKS ──────────────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  "Home", "About", "Academics", "Admissions",
  "Faculty", "Facilities", "Gallery", "News & Events", "Contact",
];

const STATS = [
  { value: 2500, suffix: "+", label: "Students Enrolled", icon: Users },
  { value: 85, suffix: "+", label: "Qualified Teachers", icon: GraduationCap },
  { value: 25, suffix: "+", label: "Years of Excellence", icon: Award },
  { value: 98, suffix: "%", label: "Board Results", icon: Trophy },
  { value: 150, suffix: "+", label: "Sports Achievements", icon: Star },
];

const WHY_ITEMS = [
  { icon: Monitor, title: "Smart Classrooms", desc: "Interactive digital boards and multimedia-enabled learning environments in every classroom." },
  { icon: GraduationCap, title: "Experienced Faculty", desc: "Over 85 highly qualified teachers with M.Ed., Ph.D., and domain specialisations." },
  { icon: Cpu, title: "Computer Labs", desc: "State-of-the-art computer labs with high-speed internet and modern hardware." },
  { icon: Microscope, title: "Science Labs", desc: "Fully-equipped Physics, Chemistry, and Biology labs meeting CBSE norms." },
  { icon: BookOpen, title: "Rich Library", desc: "10,000+ books, journals, and e-resources for deep independent learning." },
  { icon: Dumbbell, title: "Sports Facilities", desc: "Cricket ground, basketball court, indoor badminton, and athletics track." },
  { icon: Shield, title: "Safe Campus", desc: "24×7 CCTV surveillance, trained security staff, and fire-safety systems." },
  { icon: Bus, title: "Transportation", desc: "GPS-tracked school buses covering all major routes across Haridwar." },
];

const PROGRAMS = [
  {
    level: "Primary School",
    grades: "Classes I – V",
    color: "from-sky-400 to-blue-500",
    desc: "Activity-based learning focusing on foundational literacy, numeracy, and holistic cognitive development through play, exploration, and NCERT-aligned curriculum.",
    subjects: ["English & Hindi", "Mathematics", "EVS", "Art & Craft", "Music & Dance", "Physical Education"],
  },
  {
    level: "Middle School",
    grades: "Classes VI – VIII",
    color: "from-blue-500 to-indigo-600",
    desc: "Concept-driven CBSE curriculum that builds analytical thinking, scientific temper, and communication skills essential for secondary success.",
    subjects: ["Sciences", "Social Studies", "Mathematics", "Languages", "Computer Science", "Sports"],
  },
  {
    level: "Secondary School",
    grades: "Classes IX – X",
    color: "from-indigo-600 to-primary",
    desc: "Board-focused rigorous preparation with regular assessments, doubt-clearing sessions, and strong mentorship to achieve top CBSE Class X results.",
    subjects: ["Science & Technology", "Social Science", "Mathematics", "English", "Hindi / Sanskrit", "IT"],
  },
  {
    level: "Senior Secondary",
    grades: "Classes XI – XII",
    color: "from-primary to-blue-900",
    desc: "Specialised Science and Commerce streams with expert faculty, JEE/NEET coaching integration, and career counselling for competitive exam readiness.",
    subjects: ["Physics / Accountancy", "Chemistry / Business Studies", "Mathematics / Economics", "Biology / IT", "English Core", "NCC / Yoga"],
  },
];

const FACILITIES_LIST = [
  { title: "Science Labs", img: "photo-1532094349884-543559822f1e", desc: "Physics, Chemistry & Biology" },
  { title: "Computer Labs", img: "photo-1571260899304-425eee4c7efd", desc: "100+ systems, fibre internet" },
  { title: "Smart Classes", img: "photo-1580582932707-520aed937b7b", desc: "Interactive digital boards" },
  { title: "Library", img: "photo-1481627834876-b7833e8f5570", desc: "10,000+ books & e-resources" },
  { title: "Sports Ground", img: "photo-1546519638405-a2ddd16d5a8", desc: "Cricket, athletics & courts" },
  { title: "Medical Room", img: "photo-1559757148-5c350d0d3c56", desc: "Full-time nurse & first aid" },
];

const FACULTY_LIST = [
  { name: "Mr. Rajesh Kumar", role: "Principal", dept: "Leadership", qual: "M.Ed., M.Phil", img: "photo-1560250097-0b93528c311a", exp: "22 yrs" },
  { name: "Mrs. Sunita Sharma", role: "Vice Principal", dept: "Leadership", qual: "M.Sc. Physics", img: "photo-1573496359142-b8d87734a5a2", exp: "18 yrs" },
  { name: "Dr. Pradeep Mishra", role: "HOD Science", dept: "Science", qual: "Ph.D. Chemistry", img: "photo-1472099645785-5658abf4ff4e", exp: "15 yrs" },
  { name: "Mrs. Kavita Singh", role: "Sr. Teacher", dept: "Mathematics", qual: "M.Sc. Mathematics", img: "photo-1438761681033-6461ffad8d80", exp: "14 yrs" },
  { name: "Mr. Amit Tiwari", role: "HOD English", dept: "Humanities", qual: "M.A. English, B.Ed.", img: "photo-1507003211169-0a1dd7228f2d", exp: "12 yrs" },
  { name: "Mrs. Pooja Verma", role: "Sr. Teacher", dept: "Humanities", qual: "M.A. Hindi, B.Ed.", img: "photo-1534528741775-53994a69daeb", exp: "10 yrs" },
];

const DEPT_FILTERS = ["All", "Leadership", "Science", "Mathematics", "Humanities"];

const GALLERY_ITEMS = [
  { cat: "Campus", img: "photo-1523050854058-8df90110c9f1", caption: "Main School Campus" },
  { cat: "Events", img: "photo-1530099486328-e021101a494a", caption: "Annual Sports Day" },
  { cat: "Sports", img: "photo-1546519638405-a2ddd16d5a8", caption: "Cricket Tournament" },
  { cat: "Cultural", img: "photo-1603201667141-5a2d4c673378", caption: "Cultural Fest 2024" },
  { cat: "Campus", img: "photo-1580582932707-520aed937b7b", caption: "Smart Classrooms" },
  { cat: "Events", img: "photo-1503676260728-1c00da094a0b", caption: "Science Exhibition" },
  { cat: "Cultural", img: "photo-1459749411175-04bf5292ceea", caption: "Annual Day Celebration" },
  { cat: "Sports", img: "photo-1571019613454-1cb2f99b2d8b", caption: "Athletics Championship" },
  { cat: "Campus", img: "photo-1481627834876-b7833e8f5570", caption: "School Library" },
];

const GALLERY_CATS = ["All", "Campus", "Events", "Sports", "Cultural"];

const NEWS_LIST = [
  { date: "Jun 18, 2025", tag: "Examination", title: "Class X & XII Board Results 2025 — 98.4% Pass Rate", icon: Trophy },
  { date: "Jun 10, 2025", tag: "Admissions", title: "Admissions Open for Session 2025–26 — Limited Seats Available", icon: GraduationCap },
  { date: "May 28, 2025", tag: "Achievement", title: "HPS Students Win 14 Medals at District Science Olympiad", icon: Award },
  { date: "May 15, 2025", tag: "Events", title: "Annual Sports Day 2025 Held with Great Enthusiasm", icon: Dumbbell },
  { date: "Apr 30, 2025", tag: "News", title: "Smart Classroom Upgrade Completed in All Sections", icon: Monitor },
  { date: "Apr 20, 2025", tag: "Events", title: "Cultural Fest 'Utsav 2025' — Celebrating 25 Years", icon: Star },
];

const TESTIMONIALS = [
  {
    type: "Parent",
    name: "Mrs. Anita Goel",
    role: "Parent of Class X student",
    text: "Haridwar Public School has been a life-changing choice for our daughter. The faculty's dedication, modern infrastructure, and holistic approach to education have truly made a difference in her academic journey and overall personality.",
    img: "photo-1438761681033-6461ffad8d80",
    rating: 5,
  },
  {
    type: "Student",
    name: "Aryan Sharma",
    role: "Class XII, Science Topper 2024",
    text: "The teachers here pushed me beyond my limits. The science labs, smart classrooms, and the regular mock tests prepared me thoroughly for JEE. I scored 96.4% in boards and cleared JEE Mains — all thanks to HPS!",
    img: "photo-1507003211169-0a1dd7228f2d",
    rating: 5,
  },
  {
    type: "Alumni",
    name: "Priya Nautiyal",
    role: "IIT Delhi Graduate, Batch 2018",
    text: "The strong academic foundation and discipline I built at HPS carried me through IIT Delhi. The school's focus on conceptual clarity and character development shaped who I am today. Forever grateful.",
    img: "photo-1534528741775-53994a69daeb",
    rating: 5,
  },
];

const ADMISSION_STEPS = [
  { num: "01", title: "Online Enquiry", desc: "Fill the admission enquiry form on our website or visit our admissions office in person." },
  { num: "02", title: "Application Form", desc: "Download or collect the application form. Submit with required documents and application fee." },
  { num: "03", title: "Documentation", desc: "Submit birth certificate, previous mark sheets, TC, passport photos, and Aadhaar copy." },
  { num: "04", title: "Interaction", desc: "Attend the parent-student interaction session with the academic coordinator." },
  { num: "05", title: "Confirmation", desc: "Receive your admission confirmation letter and complete fee payment to secure the seat." },
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold tracking-[0.2em] uppercase text-accent mb-3 font-mono">
      {children}
    </p>
  );
}

function SectionHeading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 style={{ fontFamily: "'Playfair Display', serif" }}
      className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${light ? "text-white" : "text-primary"}`}>
      {children}
    </h2>
  );
}

function GoldButton({ children, onClick, className = "" }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick}
      className={`inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-sm hover:bg-yellow-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${className}`}>
      {children}
    </button>
  );
}

function OutlineButton({ children, light = false, className = "" }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <button className={`inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-sm border-2 transition-all duration-200 hover:-translate-y-0.5 ${light ? "border-white text-white hover:bg-white hover:text-primary" : "border-primary text-primary hover:bg-primary hover:text-white"} ${className}`}>
      {children}
    </button>
  );
}

function StatItem({ value, suffix, label, icon: Icon, index }: {
  value: number; suffix: string; label: string; icon: React.ElementType; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, 2200, active);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center text-center p-6">
      <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-4">
        <Icon size={26} className="text-accent" />
      </div>
      <div style={{ fontFamily: "'Playfair Display', serif" }}
        className="text-4xl md:text-5xl font-bold text-white mb-1">
        {count}{suffix}
      </div>
      <div className="text-blue-200 text-sm font-medium tracking-wide uppercase">{label}</div>
    </motion.div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const ids = ["home", "about", "academics", "admissions", "faculty", "facilities", "gallery", "news", "contact"];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary shadow-xl" : "bg-primary/95"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => scrollTo("home")} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div className="text-left">
              <div style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-white font-bold text-base leading-tight">Haridwar Public School</div>
              <div className="text-blue-300 text-[10px] tracking-widest uppercase">Subhash Nagar, Haridwar</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link, i) => (
              <button key={link} onClick={() => scrollTo(ids[i])}
                className="text-blue-100 hover:text-white text-sm font-medium px-3 py-2 rounded transition-colors hover:bg-white/10">
                {link}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <GoldButton onClick={() => scrollTo("admissions")} className="hidden sm:inline-flex text-sm px-5 py-2.5">
              Apply Now <ArrowRight size={15} />
            </GoldButton>
            <button onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-white rounded hover:bg-white/10 transition">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-screen" : "max-h-0"}`}>
        <div className="bg-primary/98 border-t border-white/10 px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link, i) => (
            <button key={link} onClick={() => scrollTo(ids[i])}
              className="text-blue-100 hover:text-white text-left px-4 py-3 rounded hover:bg-white/10 transition text-sm font-medium">
              {link}
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 mt-2">
            <GoldButton onClick={() => scrollTo("admissions")} className="w-full justify-center">
              Apply for Admission <ArrowRight size={16} />
            </GoldButton>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary/80">
        <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&h=1080&fit=crop&auto=format"
          alt="Haridwar Public School campus" className="w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-linear-to-br from-primary via-primary/50 to-blue-900/50" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="absolute border-r border-white"
            style={{ right: `${i * 40}px`, top: 0, bottom: 0 }} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-8">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Admissions Open 2025–26 — Limited Seats
          </motion.div>

          {/* Heading */}
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            Shaping Tomorrow&apos;s<br />
            <span className="text-accent">Leaders</span> Today
          </motion.h1>

          {/* Subheading */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="text-blue-100 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Haridwar Public School delivers world-class CBSE education, modern infrastructure, and
            holistic development to nurture confident, compassionate, and academically excellent students.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-14">
            <GoldButton className="text-base px-8 py-4">
              Apply for Admission <ArrowRight size={18} />
            </GoldButton>
            <OutlineButton light className="text-base px-8 py-4">
              <Calendar size={18} /> Schedule Campus Visit
            </OutlineButton>
          </motion.div>

          {/* Trust indicators */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-6 items-center">
            {[
              { label: "CBSE Affiliated", icon: CheckCircle },
              { label: "ISO Certified", icon: Award },
              { label: "98% Board Results", icon: Trophy },
              { label: "25+ Years Legacy", icon: Star },
            ].map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-2 text-blue-200 text-sm">
                <Icon size={16} className="text-accent" /> {label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating achievement card */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.7 }}
          className="hidden lg:block absolute right-8 bottom-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 w-60">
          <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">Class X 2024–25</p>
          <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-3xl font-bold mb-1">98.4%</p>
          <p className="text-blue-200 text-sm">Pass percentage with 24 students scoring above 90%</p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-blue-300 animate-bounce">
        <ChevronDown size={24} />
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────

function Stats() {
  return (
    <section className="bg-gradient-to-r from-primary via-blue-800 to-primary py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-white/10">
          {STATS.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  const [tab, setTab] = useState<"vision" | "mission" | "values">("vision");

  const tabs: { key: "vision" | "mission" | "values"; label: string; content: string }[] = [
    {
      key: "vision",
      label: "Our Vision",
      content: "To be the foremost institution in Uttarakhand that nurtures intellectually curious, morally grounded, and globally competent individuals — empowering every student to realise their fullest potential and contribute meaningfully to society.",
    },
    {
      key: "mission",
      label: "Our Mission",
      content: "To provide a stimulating, inclusive, and values-driven learning environment where every child is inspired to learn, grow, and excel. We achieve this through experienced faculty, modern facilities, holistic programmes, and strong community partnerships.",
    },
    {
      key: "values",
      label: "Core Values",
      content: "Integrity, Excellence, Respect, Innovation, and Compassion are the pillars that define the Haridwar Public School community. We believe that character is as important as academic achievement in shaping truly successful human beings.",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <SectionLabel>About Us</SectionLabel>
            <SectionHeading>A Legacy of Academic<br />Excellence Since 1999</SectionHeading>
            <p className="text-muted-foreground mt-6 leading-relaxed text-base">
              Founded in 1999, Haridwar Public School has grown from a small neighbourhood institution
              into one of Haridwar&apos;s most trusted CBSE-affiliated schools. Nestled in Subhash Nagar,
              our campus is a vibrant learning ecosystem that serves over 2,500 students across
              Classes I to XII.
            </p>
            <p className="text-muted-foreground mt-4 leading-relaxed text-base">
              We blend academic rigour with sports, arts, and community service — ensuring that every
              child who passes through our gates leaves with knowledge, character, and confidence.
            </p>

            {/* Vision/Mission Tabs */}
            <div className="mt-8">
              <div className="flex border-b border-border">
                {tabs.map(t => (
                  <button key={t.key} onClick={() => setTab(t.key)}
                    className={`px-5 py-3 text-sm font-semibold transition-all border-b-2 -mb-px ${tab === t.key
                      ? "border-accent text-accent"
                      : "border-transparent text-muted-foreground hover:text-primary"}`}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="pt-5 text-muted-foreground leading-relaxed text-sm">
                {tabs.find(t => t.key === tab)?.content}
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <GoldButton>
                <Download size={16} /> Download Prospectus
              </GoldButton>
              <OutlineButton>
                Explore History <ChevronRight size={16} />
              </OutlineButton>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-2xl bg-muted">
                <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700&h=550&fit=crop&auto=format"
                  alt="Students at Haridwar Public School" className="w-full h-auto object-cover" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-white rounded-xl p-5 shadow-xl">
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl font-bold text-accent">25+</p>
                <p className="text-xs text-blue-200 uppercase tracking-widest mt-1">Years of Excellence</p>
              </div>
              {/* Accred badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-white rounded-full px-4 py-3 text-center shadow-lg">
                <p className="text-xs font-bold uppercase tracking-wide">CBSE</p>
                <p className="text-[10px] text-yellow-100">Affiliated</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-12 grid grid-cols-2 gap-4">
              {[
                { year: "1999", event: "School Founded" },
                { year: "2005", event: "Secondary Board Added" },
                { year: "2012", event: "Smart Classes Launched" },
                { year: "2024", event: "Silver Jubilee Year" },
              ].map(item => (
                <div key={item.year} className="flex items-start gap-3 bg-white rounded-lg p-4 shadow-sm border border-border">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-accent text-[11px] font-bold">{item.year}</span>
                  </div>
                  <div>
                    <p className="text-primary text-sm font-semibold">{item.event}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">Milestone</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── PRINCIPAL ───────────────────────────────────────────────────────────────

function Principal() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="order-2 lg:order-1">
            <div className="relative">
              <div className="w-72 h-80 mx-auto lg:mx-0 rounded-2xl overflow-hidden shadow-2xl bg-muted">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&auto=format"
                  alt="Mr. Rajesh Kumar, Principal" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-6 bg-primary rounded-xl px-6 py-3 shadow-xl text-center">
                <p className="text-white font-bold text-sm">Mr. Rajesh Kumar</p>
                <p className="text-accent text-xs">Principal, M.Ed., M.Phil</p>
              </div>
            </div>
          </motion.div>

          {/* Message */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="order-1 lg:order-2">
            <SectionLabel>Principal&apos;s Message</SectionLabel>
            <SectionHeading>Education is the Most<br />Powerful Tool</SectionHeading>
            <div className="relative mt-8">
              <div className="absolute -top-4 -left-2 text-accent opacity-20" style={{ fontSize: "80px", fontFamily: "serif", lineHeight: 1 }}>&ldquo;</div>
              <p className="text-muted-foreground leading-relaxed text-base relative z-10 pl-4">
                At Haridwar Public School, we believe that every child is a unique individual with
                immense potential waiting to be unlocked. Our role, as educators, is not just to
                deliver lessons — but to inspire curiosity, build resilience, and instil a love for
                lifelong learning.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base mt-4 pl-4">
                With a faculty of over 85 dedicated educators, state-of-the-art infrastructure,
                and a curriculum that balances academic excellence with holistic development,
                we remain committed to being the finest school in Haridwar. Our students&apos;
                success is our greatest achievement.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4 pl-4">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} size={18} fill="#c9920f" className="text-accent" />
              ))}
              <span className="text-muted-foreground text-sm">Trusted by 2500+ families</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── WHY CHOOSE ──────────────────────────────────────────────────────────────

function WhyChoose() {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <SectionLabel>Why Choose HPS</SectionLabel>
          <SectionHeading light>Why Thousands of Parents<br />Trust Haridwar Public School</SectionHeading>
          <p className="text-blue-200 mt-4 max-w-2xl mx-auto leading-relaxed">
            From world-class facilities to dedicated mentorship, every aspect of HPS is designed to
            give your child every advantage in academics, sports, and life.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_ITEMS.map((item, i) => (
            <motion.div key={item.title}
              initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/40 rounded-xl p-6 transition-all duration-300 cursor-default">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/30 transition">
                <item.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {item.title}
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROGRAMS ─────────────────────────────────────────────────────────────────

function Programs() {
  const [active, setActive] = useState(0);
  const prog = PROGRAMS[active];

  return (
    <section id="academics" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>Academic Programs</SectionLabel>
          <SectionHeading>Comprehensive CBSE Curriculum<br />from Class I to XII</SectionHeading>
        </div>

        {/* Level tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {PROGRAMS.map((p, i) => (
            <button key={p.level} onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${active === i
                ? "bg-primary text-white shadow-md"
                : "bg-white text-muted-foreground border border-border hover:border-primary hover:text-primary"}`}>
              {p.level}
            </button>
          ))}
        </div>

        {/* Active program card */}
        <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden">
          <div className={`h-2 bg-gradient-to-r ${prog.color}`} />
          <div className="p-8 md:p-12 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-baseline gap-3 mb-4">
                <h3 style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-2xl font-bold text-primary">{prog.level}</h3>
                <span className="text-accent font-semibold text-sm bg-accent/10 px-3 py-1 rounded-full">{prog.grades}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{prog.desc}</p>
              <div className="mt-8 flex gap-3">
                <GoldButton>Enquire Now <ArrowRight size={16} /></GoldButton>
                <OutlineButton>Download Syllabus <Download size={16} /></OutlineButton>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">Subjects Offered</p>
              <div className="grid grid-cols-2 gap-3">
                {prog.subjects.map(s => (
                  <div key={s} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle size={14} className="text-accent shrink-0" /> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── FACILITIES ──────────────────────────────────────────────────────────────

function Facilities() {
  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>Our Facilities</SectionLabel>
          <SectionHeading>World-Class Infrastructure<br />for Exceptional Learning</SectionHeading>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Every facility at HPS is purpose-built to inspire curiosity, enable hands-on learning,
            and support the physical and mental wellbeing of our students.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES_LIST.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-xl shadow-md bg-muted h-64 cursor-default">
              <img
                src={`https://images.unsplash.com/${f.img}?w=600&h=400&fit=crop&auto=format`}
                alt={f.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{f.title}</h3>
                <p className="text-blue-200 text-sm mt-1">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FACULTY ─────────────────────────────────────────────────────────────────

function Faculty() {
  const [dept, setDept] = useState("All");
  const filtered = FACULTY_LIST.filter(f => dept === "All" || f.dept === dept);

  return (
    <section id="faculty" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <SectionLabel>Our Faculty</SectionLabel>
          <SectionHeading>Meet Our Distinguished<br />Educators</SectionHeading>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Our team of 85+ qualified educators bring passion, expertise, and decades of experience
            to guide every student toward excellence.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {DEPT_FILTERS.map(d => (
            <button key={d} onClick={() => setDept(d)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${dept === d
                ? "bg-accent text-white"
                : "bg-white text-muted-foreground border border-border hover:border-accent hover:text-accent"}`}>
              {d}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((f, i) => (
            <motion.div key={f.name}
              initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white rounded-xl shadow-sm border border-border p-6 flex gap-4 hover:shadow-md transition">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-muted shrink-0">
                <img src={`https://images.unsplash.com/${f.img}?w=120&h=120&fit=crop&auto=format`}
                  alt={f.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-primary font-bold text-base">{f.name}</h3>
                <p className="text-accent text-sm font-semibold">{f.role}</p>
                <p className="text-muted-foreground text-xs mt-1">{f.qual}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{f.dept}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock size={11} /> {f.exp}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <OutlineButton>View All Faculty <ChevronRight size={16} /></OutlineButton>
        </div>
      </div>
    </section>
  );
}

// ─── ADMISSION PROCESS ───────────────────────────────────────────────────────

function AdmissionProcess() {
  return (
    <section id="admissions" className="py-20 lg:py-28 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <SectionLabel>Admissions 2025–26</SectionLabel>
          <SectionHeading light>Simple 5-Step Admission<br />Process</SectionHeading>
          <p className="text-blue-200 mt-4 max-w-xl mx-auto">
            Joining the HPS family is straightforward. Follow these steps to secure your child&apos;s
            place at Haridwar&apos;s premier school.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-white/10" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ADMISSION_STEPS.map((step, i) => (
              <motion.div key={step.num}
                initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center">
                <div className="relative z-10 w-24 h-24 rounded-full border-4 border-accent/40 bg-primary flex flex-col items-center justify-center mb-5 shadow-lg">
                  <span className="text-accent text-xs font-mono font-bold tracking-widest">STEP</span>
                  <span style={{ fontFamily: "'Playfair Display', serif" }}
                    className="text-white text-3xl font-bold leading-none">{step.num}</span>
                </div>
                <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {step.title}
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <div className="mt-16 bg-accent rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-2xl font-bold mb-1">
              Ready to Begin Your Journey?
            </h3>
            <p className="text-yellow-100 text-sm">Seats fill fast. Apply today to secure your child&apos;s future at HPS.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="bg-white text-accent font-bold px-6 py-3 rounded-sm hover:bg-yellow-50 transition flex items-center gap-2">
              Apply Now <ArrowRight size={16} />
            </button>
            <button className="border-2 border-white text-white font-semibold px-6 py-3 rounded-sm hover:bg-white/10 transition flex items-center gap-2">
              <Phone size={16} /> Call Admissions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────────────

function Achievements() {
  const items = [
    { icon: Trophy, title: "Board Toppers", stat: "24 students above 90%", sub: "CBSE Class X & XII 2024–25" },
    { icon: Target, title: "Olympiad Medals", stat: "48 Medals", sub: "National Science, Maths & English Olympiad" },
    { icon: Dumbbell, title: "Sports Champions", stat: "12 State Titles", sub: "Cricket, Athletics & Kabaddi" },
    { icon: Award, title: "National Honours", stat: "6 Awards", sub: "Best School Award, Uttarakhand 2023 & 2024" },
    { icon: Lightbulb, title: "Innovation", stat: "3 Patents", sub: "Student Science Fair National Finals" },
    { icon: Heart, title: "Community", stat: "500+ hours", sub: "Annual NSS & Community Service" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>Pride of HPS</SectionLabel>
          <SectionHeading>Achievements That Define<br />Our Standard</SectionHeading>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div key={item.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex gap-5 p-6 bg-secondary rounded-xl border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors duration-300">
                <item.icon size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-primary font-bold text-base mb-1">{item.title}</h3>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-accent text-xl font-bold">{item.stat}</p>
                <p className="text-muted-foreground text-xs mt-1">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function Gallery() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === cat);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <SectionLabel>Campus Gallery</SectionLabel>
          <SectionHeading>Life at Haridwar<br />Public School</SectionHeading>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {GALLERY_CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${cat === c
                ? "bg-primary text-white"
                : "bg-white text-muted-foreground border border-border hover:border-primary hover:text-primary"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item, i) => (
            <motion.div key={`${item.img}-${i}`}
              initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-xl bg-muted cursor-pointer ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              style={{ height: i === 0 ? "340px" : "160px" }}>
              <img src={`https://images.unsplash.com/${item.img}?w=600&h=400&fit=crop&auto=format`}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-semibold text-sm">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── NEWS & EVENTS ───────────────────────────────────────────────────────────

function NewsEvents() {
  return (
    <section id="news" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <SectionLabel>News & Events</SectionLabel>
            <SectionHeading>Latest Updates from<br />HPS Campus</SectionHeading>
          </div>
          <OutlineButton>View All News <ChevronRight size={16} /></OutlineButton>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEWS_LIST.map((item, i) => (
            <motion.div key={item.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-secondary border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300 cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon size={16} className="text-primary" />
                </div>
                <span className="text-xs font-semibold text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>
              <h3 className="text-primary font-semibold text-base leading-snug mb-3 group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-xs flex items-center gap-1.5">
                  <Calendar size={11} /> {item.date}
                </span>
                <ChevronRight size={15} className="text-accent opacity-0 group-hover:opacity-100 transition" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────

function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>Testimonials</SectionLabel>
          <SectionHeading light>What Our Community<br />Says About HPS</SectionHeading>
        </div>

        {/* Type selector */}
        <div className="flex justify-center gap-3 mb-10">
          {TESTIMONIALS.map((t, i) => (
            <button key={t.type} onClick={() => setActive(i)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${active === i
                ? "bg-accent text-white"
                : "bg-white/10 text-blue-200 hover:bg-white/20"}`}>
              {t.type}
            </button>
          ))}
        </div>

        {/* Active testimonial */}
        <motion.div key={active} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 md:p-12 text-center">
          <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 bg-muted border-4 border-accent/30">
            <img src={`https://images.unsplash.com/${TESTIMONIALS[active].img}?w=120&h=120&fit=crop&auto=format`}
              alt={TESTIMONIALS[active].name} className="w-full h-full object-cover" />
          </div>
          <div className="flex justify-center gap-1 mb-5">
            {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
              <Star key={i} size={18} fill="#c9920f" className="text-accent" />
            ))}
          </div>
          <p className="text-blue-100 text-lg leading-relaxed italic mb-6">
            &ldquo;{TESTIMONIALS[active].text}&rdquo;
          </p>
          <p style={{ fontFamily: "'Playfair Display', serif" }} className="text-white font-bold text-lg">
            {TESTIMONIALS[active].name}
          </p>
          <p className="text-accent text-sm mt-1">{TESTIMONIALS[active].role}</p>
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === active ? "bg-accent w-6" : "bg-white/30"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", grade: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", phone: "", email: "", grade: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>Get in Touch</SectionLabel>
          <SectionHeading>We&apos;d Love to Hear<br />From You</SectionHeading>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="bg-white rounded-2xl shadow-md border border-border p-8">
              <h3 style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-primary text-xl font-bold mb-6">Admission Enquiry Form</h3>
              {sent ? (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <CheckCircle size={40} className="text-green-500 mb-3" />
                  <p className="text-primary font-semibold">Enquiry Submitted!</p>
                  <p className="text-muted-foreground text-sm mt-1">We will contact you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input required value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        placeholder="Parent / Guardian name"
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">
                        Phone *
                      </label>
                      <input required value={form.phone} type="tel"
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98765 43210"
                        className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input value={form.email} type="email"
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">
                      Class Seeking Admission
                    </label>
                    <select value={form.grade}
                      onChange={e => setForm(p => ({ ...p, grade: e.target.value }))}
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition">
                      <option value="">Select Class</option>
                      {["Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1.5 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea value={form.message} rows={4}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="Any specific questions or requirements..."
                      className="w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none" />
                  </div>
                  <GoldButton className="w-full justify-center py-3.5">
                    Send Enquiry <ArrowRight size={16} />
                  </GoldButton>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col gap-6">
            {/* Info cards */}
            {[
              {
                icon: MapPin, title: "Address",
                lines: ["Haridwar Public School", "Subhash Nagar, Haridwar", "Uttarakhand – 249401, India"],
              },
              {
                icon: Phone, title: "Phone",
                lines: ["+91-1334-275XXX (Office)", "+91-94121-XXXXX (Admissions)", "Mon–Sat, 9 AM – 4 PM"],
              },
              {
                icon: Mail, title: "Email",
                lines: ["info@haridwarpublicschool.edu.in", "admissions@haridwarpublicschool.edu.in"],
              },
            ].map(card => (
              <div key={card.title} className="flex gap-4 bg-white rounded-xl p-5 border border-border shadow-sm">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <card.icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-primary font-bold text-sm mb-1">{card.title}</p>
                  {card.lines.map(l => (
                    <p key={l} className="text-muted-foreground text-sm">{l}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a href="https://wa.me/919412100000"
              className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white rounded-xl p-5 transition-colors">
              <MessageCircle size={22} />
              <div>
                <p className="font-bold text-sm">Chat on WhatsApp</p>
                <p className="text-green-100 text-xs">Quick response within minutes</p>
              </div>
              <ExternalLink size={16} className="ml-auto opacity-70" />
            </a>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden h-44 bg-muted border border-border relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-blue-100 flex flex-col items-center justify-center gap-2">
                <MapPin size={32} className="text-primary" />
                <p className="text-primary font-semibold text-sm">Subhash Nagar, Haridwar</p>
                <a href="https://maps.google.com"
                  className="text-xs text-accent hover:underline flex items-center gap-1">
                  Open in Google Maps <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  const quickLinks = ["Home", "About Us", "Academics", "Admissions", "Faculty", "Facilities"];
  const academicLinks = ["Primary School (I–V)", "Middle School (VI–VIII)", "Secondary (IX–X)", "Senior Secondary (XI–XII)", "CBSE Curriculum", "Co-curricular"];
  const admissionLinks = ["Admission Process", "Online Application", "Fee Structure", "Scholarship", "Prospectus", "FAQs"];

  return (
    <footer className="bg-[#070f2b] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <GraduationCap size={20} className="text-white" />
              </div>
              <div>
                <p style={{ fontFamily: "'Playfair Display', serif" }} className="font-bold text-base leading-tight">
                  Haridwar Public School
                </p>
                <p className="text-blue-400 text-[10px] tracking-widest uppercase">Est. 1999</p>
              </div>
            </div>
            <p className="text-blue-300 text-sm leading-relaxed mb-6">
              Delivering quality CBSE education with modern infrastructure, experienced faculty,
              and holistic student development in the heart of Haridwar, Uttarakhand.
            </p>
            <div className="flex gap-3">
              {[
                { label: "FB", color: "hover:bg-blue-600" },
                { label: "TW", color: "hover:bg-sky-500" },
                { label: "IG", color: "hover:bg-pink-600" },
                { label: "YT", color: "hover:bg-red-600" },
                { label: "IN", color: "hover:bg-blue-700" },
              ].map(s => (
                <button key={s.label}
                  className={`w-9 h-9 rounded-full bg-white/10 ${s.color} transition-colors text-xs font-bold`}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-accent font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l}>
                  <button className="text-blue-300 hover:text-white text-sm flex items-center gap-2 transition-colors">
                    <ChevronRight size={13} className="text-accent" /> {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-accent font-semibold text-sm uppercase tracking-widest mb-5">Academics</h4>
            <ul className="space-y-2.5">
              {academicLinks.map(l => (
                <li key={l}>
                  <button className="text-blue-300 hover:text-white text-sm flex items-center gap-2 transition-colors">
                    <ChevronRight size={13} className="text-accent" /> {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent font-semibold text-sm uppercase tracking-widest mb-5">Contact Us</h4>
            <div className="space-y-4 text-sm text-blue-300">
              <div className="flex gap-3">
                <MapPin size={15} className="text-accent mt-0.5 shrink-0" />
                <span>Subhash Nagar, Haridwar, Uttarakhand – 249401</span>
              </div>
              <div className="flex gap-3">
                <Phone size={15} className="text-accent mt-0.5 shrink-0" />
                <span>+91-1334-275XXX</span>
              </div>
              <div className="flex gap-3">
                <Mail size={15} className="text-accent mt-0.5 shrink-0" />
                <span>info@haridwarpublicschool.edu.in</span>
              </div>
              <div className="flex gap-3">
                <Globe size={15} className="text-accent mt-0.5 shrink-0" />
                <span>www.haridwarpublicschool.edu.in</span>
              </div>
            </div>
            <div className="mt-6">
              <GoldButton className="text-sm px-5 py-2.5">
                Admissions Open <ArrowRight size={15} />
              </GoldButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-blue-400 text-xs">
            &copy; {new Date().getFullYear()} Haridwar Public School. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-blue-400">
            <button className="hover:text-white transition">Privacy Policy</button>
            <button className="hover:text-white transition">Terms & Conditions</button>
            <button className="hover:text-white transition">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="font-sans bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Principal />
        <WhyChoose />
        <Programs />
        <Facilities />
        <Faculty />
        <AdmissionProcess />
        <Achievements />
        <Gallery />
        <NewsEvents />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
