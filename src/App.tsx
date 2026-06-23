import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Briefcase, 
  Award, 
  CheckCircle2, 
  Search, 
  Target, 
  Users, 
  Globe, 
  Compass, 
  HelpCircle, 
  ChevronRight, 
  Star, 
  User, 
  LogOut, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Terminal,
  Send,
  Building,
  FileText,
  BadgeAlert,
  Download,
  Flame,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import CareerAIEngine from "./components/CareerAIEngine";
import LiveChat from "./components/LiveChat";
import { Course, Internship, Upskill } from "./types";
import {
  NvidiaLogo,
  StripeLogo,
  GoogleCloudLogo,
  MetaLogo,
  ApexSystemsLogo,
  NexusCybersecurityLogo,
  SyncTechLogo,
  ALL_PARTNER_LOGOS
} from "./components/CompanyLogos";

// Static data mirroring Server catalog 
const SAMPLE_COURSES: Course[] = [
  { id: "ai-ml", title: "AI & Machine Learning Certification", category: "AI & ML", duration: "12 Weeks", level: "Intermediate", desc: "Build neural networks, train deep learning models, and deploy production ML systems with Python.", code: "APT-AIML" },
  { id: "data-science", title: "Data Science & Analytics", category: "Data Science", duration: "10 Weeks", level: "Beginner", desc: "Master statistics, predictive modeling, and business intelligence with Python and SQL.", code: "APT-DS" },
  { id: "web-dev", title: "Web Development (Full Stack React & Node)", category: "Web Development", duration: "8 Weeks", level: "Beginner", desc: "Build responsive web apps with React, Node.js, Express, and modern database systems.", code: "APT-FSWD" },
  { id: "cybersecurity", title: "Cybersecurity & Ethic Hacking", category: "Cybersecurity", duration: "10 Weeks", level: "Intermediate", desc: "Understand threat vectors, network security, penetration testing, and ethical hacking.", code: "APT-SEC" },
  { id: "cloud-computing", title: "Cloud Computing (AWS/GCP)", category: "Cloud Computing", duration: "8 Weeks", level: "Intermediate", desc: "Deploy scalable, fault-tolerant systems in AWS and Google Cloud Platform.", code: "APT-CLD" },
  { id: "digital-marketing", title: "Digital Marketing & Brand Strategy", category: "Digital Marketing", duration: "6 Weeks", level: "Beginner", desc: "Master SEO, SEM, content strategy, growth hacking, and campaign analytics.", code: "APT-MKT" },
  { id: "ui-ux", title: "UI/UX Design & Figma Prototyping", category: "UI/UX Design", duration: "8 Weeks", level: "Beginner", desc: "Create gorgeous user journeys, high-fidelity prototypes, and design systems in Figma.", code: "APT-UIUX" }
];

const SAMPLE_INTERNSHIPS: Internship[] = [
  { id: "intl-ai", title: "Remote AI & Deep Learning Intern", company: "Aptiora Labs & Partners", duration: "3 Months", stipend: "$800/Mo stipend", details: "Work on real-world natural language processing, LLM fine-tuning, or computer vision datasets under senior technical mentorship." },
  { id: "intl-web", title: "Web Application Developer Intern", company: "Sync Technologies", duration: "3 Months", stipend: "$650/Mo stipend", details: "Build production React interfaces, optimize state management, and write robust back-end APIs in Agile squads." },
  { id: "intl-sec", title: "Cybersecurity Defenses Apprentice", company: "Nexus Cybersecurity", duration: "3 Months", stipend: "Unpaid / Mentor-Led", details: "Execute vulnerability scanning, compliance monitoring, and assist in red-team/blue-team simulation audits." },
  { id: "intl-data", title: "Market Intelligence & Data Consult", company: "Aptiora Consulting", duration: "3 Months", stipend: "$700/Mo stipend", details: "Build interactive executive dashboards, model key business metrics, and deliver slide decks with predictive trends." }
];

const SAMPLE_UPSKILLS: Upskill[] = [
  { id: "up-exec", title: "Executive Tech Leadership Course", duration: "6 Weeks", format: "Weekend Live Hybrid", target: "Managers & Tech Leads", desc: "Bridge software development strategy, modern artificial intelligence operations, and agile scaling architecture concepts." },
  { id: "up-transition", title: "Career Transition Blueprint", duration: "16 Weeks", format: "Self-Paced + Live Scrum Masterclass", target: "Non-Tech Professionals", desc: "Intensive custom bootcamp, guaranteed mock whiteboard interviews, curriculum overhaul and portfolio restructuring." },
  { id: "up-soft", title: "Professional Communication & Interview Prep Master", duration: "4 Weeks", format: "Live Coaching", target: "Graduates & Job-Seekers", desc: "Polish high-stakes public speaking, project presentations, tech salary negotiation, and resume layouts." }
];

const SUCCESS_STORY_SLIDES = [
  {
    name: "Abhishek Mehta",
    role: "AI Engineer, NVIDIA",
    quote: "Aptiora's continuous AI/ML track transformed my theory-dense CV. Within 3 weeks of starting my remote internship at Aptiora Labs, I landed my AWS cloud project which set me apart in my job applications.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop",
    verified: "Assigned via Aptiora Labs partner"
  },
  {
    name: "Sarah Jenkins",
    role: "Full-Stack Developer, Stripe",
    quote: "Transitioning from sales was daunting. The web development bootcamp gave me high-intensity skills, and the subsequent remote internship on live dashboards at Sync Tech gave me the exact portfolio project Stripe was scanning for.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
    verified: "Transition Program Alumnus"
  },
  {
    name: "Marcus Thorne",
    role: "SOC Lead, SentinelOps",
    quote: "The practical cyber simulation projects with Nexus security during the internship were eye-opening. I walked into interviews describing actual cloud threat mitigations rather than definitions. Best educational decision of my life.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop",
    verified: "Nexus Cybersecurity Partner"
  }
];

const getCompanyLogo = (companyName: string) => {
  const normalized = companyName.toLowerCase();
  if (normalized.includes("nvidia")) return <NvidiaLogo className="h-5" />;
  if (normalized.includes("stripe")) return <StripeLogo className="h-5" />;
  if (normalized.includes("google")) return <GoogleCloudLogo className="h-5" />;
  if (normalized.includes("meta")) return <MetaLogo className="h-5" />;
  if (normalized.includes("apex")) return <ApexSystemsLogo className="h-5" />;
  if (normalized.includes("nexus") || normalized.includes("sentinel") || normalized.includes("cybersecurity")) return <NexusCybersecurityLogo className="h-5" />;
  if (normalized.includes("sync") || normalized.includes("technologies")) return <SyncTechLogo className="h-5" />;
  // Partners mapping
  if (normalized.includes("labs")) return <NvidiaLogo className="h-5" />;
  if (normalized.includes("consulting")) return <ApexSystemsLogo className="h-5" />;
  return <Building className="w-3.5 h-3.5 text-brand-deep" />;
};

export default function App() {
  // Current Tab: home, courses, internships, upskills, dashboard, support
  const [currentTab, setCurrentTab] = useState<string>("home");
  
  // Student Auth Simulation (Pre-populates with details based on localStorage / context)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem("aptiora_isLoggedIn");
    return saved !== null ? saved === "true" : true;
  });
  
  const [studentDetails, setStudentDetails] = useState(() => {
    const saved = localStorage.getItem("aptiora_studentDetails");
    return saved ? JSON.parse(saved) : {
      name: "Utkarsh Makwana",
      email: "UtkarshMakwana14@gmail.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
      registeredAt: "2026-06-15"
    };
  });

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem("aptiora_isLoggedIn", String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem("aptiora_studentDetails", JSON.stringify(studentDetails));
  }, [studentDetails]);

  // Local student progress tracking
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>(["web-dev", "ai-ml"]);
  const [appliedInternships, setAppliedInternships] = useState<Array<{ id: string; status: string; appliedOn: string }>>([
    { id: "intl-web", status: "HR Interview Scheduled", appliedOn: "2026-06-19" }
  ]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filters for Courses
  const [courseSearch, setCourseSearch] = useState<string>("");
  const [selectedCourseCat, setSelectedCourseCat] = useState<string>("All");
  const [selectedCourseLevel, setSelectedCourseLevel] = useState<string>("All");

  // Filters for Internships
  const [internSearch, setInternSearch] = useState<string>("");
  const [selectedInternStipend, setSelectedInternStipend] = useState<string>("All");

  // Interactive Testimonial Slider Index
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  // Application/Enrollment Modals
  const [activeEnrollModal, setActiveEnrollModal] = useState<Course | null>(null);
  const [activeApplyModal, setActiveApplyModal] = useState<Internship | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);

  // Mini State for dynamic form submissions
  const [proposalNotes, setProposalNotes] = useState<string>("");
  const [proposalResumeFile, setProposalResumeFile] = useState<string>("Utkarsh_Web_AI_Resume.pdf");
  const [contactFormSubmitted, setContactFormSubmitted] = useState<boolean>(false);

  // Alert system helper
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleEnroll = (courseId: string) => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    if (enrolledCourses.includes(courseId)) {
      showToast("You are already enrolled in this certification pathway! Head to your Student Portal.");
      return;
    }
    setEnrolledCourses(prev => [...prev, courseId]);
    const courseObj = SAMPLE_COURSES.find(c => c.id === courseId);
    showToast(`Successfully enrolled in ${courseObj?.title || 'Program'}! Your custom portal curriculum has been compiled.`);
    setActiveEnrollModal(null);
  };

  const handleApplyInternship = (internshipId: string) => {
    if (!isLoggedIn) {
      setLoginModalOpen(true);
      return;
    }
    if (appliedInternships.some(item => item.id === internshipId)) {
      showToast("You already have an active application for this role. Check your status in the Student Portal.");
      return;
    }
    setAppliedInternships(prev => [...prev, {
      id: internshipId,
      status: "Application Submitted / Resume Screening",
      appliedOn: new Date().toLocaleDateString()
    }]);
    const internObj = SAMPLE_INTERNSHIPS.find(i => i.id === internshipId);
    showToast(`Proposal received for ${internObj?.title || 'Internship'}. The hiring council will contact you at your registered email.`);
    setActiveApplyModal(null);
    setProposalNotes("");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    showToast("Logged out of Aptiora student space.");
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col antialiased relative" id="applet-viewport">
      {/* Light Theme Background Ambient Rings */}
      <div className="absolute top-[8%] left-[5%] w-[400px] h-[400px] bg-brand-deep/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[3%] w-[500px] h-[500px] bg-brand-electric/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[8%] w-[350px] h-[350px] bg-brand-deep/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Global Nav Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-brand-deep/10 shadow-sm" id="global-header">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo with Metallic/Electric Infinity Concept */}
          <div 
            onClick={() => setCurrentTab("home")} 
            className="flex items-center gap-3 cursor-pointer group" 
            id="brand-logo-trigger"
          >
            <div className="w-11 h-11 bg-brand-deep hover:bg-brand-electric rounded-xl flex items-center justify-center p-0.5 shadow-md shadow-brand-deep/20 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-deep to-brand-electric opacity-80" />
              {/* Silver Metallic Infinity SVG Logo */}
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="w-6 h-6 text-white relative z-10 animate-pulse"
              >
                <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4Z" />
              </svg>
            </div>
            <div>
              <span className="text-2xl font-display font-black tracking-tight text-brand-deep flex items-center leading-none">
                Aptiora
                <span className="text-brand-electric font-bold text-lg font-sans ml-0.5">.</span>
              </span>
              <span className="text-[9px] text-brand-silver font-bold tracking-widest uppercase block mt-0.5 leading-none">Continuous Learning</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold" id="primary-desktop-navigation">
            {[
              { id: "home", label: "Home" },
              { id: "courses", label: "Featured Courses" },
              { id: "internships", label: "Internships" },
              { id: "upskills", label: "Upskilling Programs" },
              { id: "dashboard", label: "Student Portal" },
              { id: "support", label: "Assistance" }
            ].map(tab => {
              const active = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-link-${tab.id}`}
                  onClick={() => {
                    setCurrentTab(tab.id);
                    // Reset tab filters if any
                    if (tab.id === 'courses') { setCourseSearch(""); setSelectedCourseCat("All"); }
                    if (tab.id === 'internships') { setInternSearch(""); }
                  }}
                  className={`px-3.5 py-2.5 rounded-xl transition-all relative ${
                    active 
                      ? "text-brand-deep bg-brand-deep/5 border-b-2 border-brand-deep" 
                      : "text-gray-600 hover:text-brand-deep hover:bg-slate-100"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {tab.id === "dashboard" && enrolledCourses.length > 0 && (
                      <span className="w-2 h-2 rounded-full bg-brand-electric animate-ping" />
                    )}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* User Auth Buttons / Profile Indicator */}
          <div className="flex items-center gap-3.5" id="user-sessions-space">
            {isLoggedIn ? (
              <div className="flex items-center gap-3 bg-slate-100/85 p-1.5 pr-3.5 rounded-full border border-brand-deep/5">
                <img 
                  src={studentDetails.avatar} 
                  alt={studentDetails.name} 
                  className="w-8 h-8 rounded-full object-cover border border-brand-deep/20 shadow-sm"
                  onClick={() => setCurrentTab("dashboard")}
                />
                <div className="hidden sm:block text-left">
                  <p className="text-[11px] font-bold text-gray-800 leading-tight block">{studentDetails.name}</p>
                  <span className="text-[9px] text-brand-silver font-medium block">Trainee Space</span>
                </div>
                <button 
                  id="user-logout-button"
                  onClick={handleLogout}
                  title="Logout"
                  className="text-gray-400 hover:text-red-500 transition-colors ml-1"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                id="user-login-trigger-button"
                onClick={() => setLoginModalOpen(true)}
                className="bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand-deep/15"
              >
                Student Login Portal
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Toast Notice System */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            id="toast-alert"
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
          >
            <div className="bg-white border-l-4 border-brand-deep text-slate-800 p-4 rounded-xl shadow-xl flex items-start gap-3 border border-slate-100">
              <CheckCircle2 className="w-5 h-5 text-brand-deep shrink-0 mt-0.5" />
              <div className="flex-1 text-xs">
                <p className="font-bold text-slate-900">System Notification</p>
                <p className="mt-0.5 text-slate-600 leading-relaxed">{toastMessage}</p>
              </div>
              <button 
                className="text-slate-400 hover:text-slate-600 text-sm font-bold pl-2"
                onClick={() => setToastMessage(null)}
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Views Wrapper */}
      <main className="flex-1 w-full" id="platform-views">
        
        {/* ==================================================== */}
        {/* PAGE 1: HOME LANDING VIEW                             */}
        {/* ==================================================== */}
        {currentTab === "home" && (
          <div id="home-view" className="animate-fadeIn">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-24 md:pt-16 md:pb-28 border-b border-brand-deep/5 bg-gradient-to-b from-brand-dark via-white to-brand-dark grid-bg" id="hero-workspace">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Side: Pitch and Action Keys */}
                <div className="lg:col-span-7 space-y-7 text-left" id="hero-marketing-col">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-deep/10 text-brand-deep text-xs font-bold border border-brand-deep/25 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-brand-electric animate-bounce" />
                    <span>Next-Gen EdTech Continuous Career Matrix</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5.5.xl font-display font-extrabold tracking-tight text-slate-900 leading-tight">
                    Learn. Upskill.<br />
                    <span className="text-gradient-blue">Intern. Succeed.</span>
                  </h1>

                  <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                    Transform your professional trajectory with high-impact industry certifications, remote hands-on internships inside our private enterprise networks, and expert upskilling agendas built specifically for the transitioning workforce.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      id="hero-explore-courses-button"
                      onClick={() => setCurrentTab("courses")}
                      className="bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold px-6 py-3.5 rounded-xl transition-all shadow-md shadow-brand-deep/20 hover:-translate-y-0.5 flex items-center gap-2 group"
                    >
                      Explore Courses
                      <BookOpen className="w-4 h-4 text-brand-silver group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      id="hero-internships-button"
                      onClick={() => setCurrentTab("internships")}
                      className="bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold px-6 py-3.5 rounded-xl transition-all border border-slate-200 shadow-sm hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      Apply for Internships
                      <Briefcase className="w-4 h-4 text-brand-electric" />
                    </button>
                  </div>

                  {/* Value Props Row */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-xl">
                    <div className="text-left">
                      <span className="text-xs font-bold text-slate-900 block">✓ Certified Curriculum</span>
                      <span className="text-[10px] text-gray-500">Expert-Led Modules</span>
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold text-slate-900 block">✓ Real Internships</span>
                      <span className="text-[10px] text-gray-500">Industry-Backed</span>
                    </div>
                    <div className="text-left">
                      <span className="text-xs font-bold text-slate-900 block">✓ 1-on-1 Mentoring</span>
                      <span className="text-[10px] text-gray-500">Strategic Support</span>
                    </div>
                  </div>
                </div>

                {/* Right Side: High Fidelity Visual Card with Animated Infinity Element */}
                <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0" id="hero-graphic-col">
                  {/* Outer circle glow rings */}
                  <div className="absolute w-80 h-80 rounded-full border border-brand-electric/15 animate-ping-slow pointer-events-none" />
                  <div className="absolute w-64 h-64 rounded-full border border-brand-deep/10 pointer-events-none" />
                  
                  {/* Decorative Glowing Isometric Glass Card */}
                  <div className="glass-panel-glow p-6 rounded-2xl border-brand-electric/25 relative w-80 md:w-96 text-left shadow-lg scale-100 md:scale-105 z-10">
                    <div className="absolute top-4 right-4 text-brand-electric">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="flex items-center gap-2.5 mb-5 border-b border-slate-100 pb-3">
                      <div className="w-8 h-8 rounded-lg bg-brand-deep/10 flex items-center justify-center text-brand-deep">
                        <Target className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Career Vector Mapping</h4>
                        <span className="text-[9px] text-brand-silver uppercase font-semibold">Trainee Simulation Matrix</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {/* Course indicator */}
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5 text-brand-deep" />
                          <span className="text-[11px] text-slate-700 font-semibold">Cert: AI & Machine Learning</span>
                        </div>
                        <span className="text-[9px] bg-brand-deep/10 text-brand-deep px-1.5 py-0.5 rounded font-bold">12w</span>
                      </div>

                      {/* Connector Line */}
                      <div className="flex justify-center -my-2">
                        <div className="w-0.5 h-4 bg-gradient-to-b from-brand-deep to-brand-electric" />
                      </div>

                      {/* Internship indicator */}
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-3.5 h-3.5 text-brand-electric" />
                          <span className="text-[11px] text-slate-700 font-semibold">Intern: Remote DL Labs</span>
                        </div>
                        <span className="text-[9px] bg-brand-electric/10 text-brand-electric px-1.5 py-0.5 rounded font-bold">Paid</span>
                      </div>

                      {/* Connector Line */}
                      <div className="flex justify-center -my-2">
                        <div className="w-0.5 h-4 bg-gradient-to-b from-brand-electric to-brand-silver" />
                      </div>

                      {/* Success indicator */}
                      <div className="bg-gradient-to-r from-brand-deep to-brand-electric p-3 rounded-lg text-white flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-white" />
                          <span className="text-[11px] font-bold">Launch: NVIDIA AI Engineer</span>
                        </div>
                        <span className="text-[10px] text-brand-dark bg-white font-black px-1.5 py-0.5 rounded uppercase">HIRED</span>
                      </div>
                    </div>

                    {/* Infinite Growth Badge */}
                    <div className="mt-5 border-t border-slate-100 pt-3 flex items-center justify-between text-[10px]">
                      <span className="text-[9px] text-brand-silver font-bold uppercase flex items-center gap-1">
                        <Globe className="w-3 h-3 text-brand-deep" /> Active Internship Sync
                      </span>
                      <span className="text-emerald-500 font-bold flex items-center gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Now
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Logo Carousel Section (Hiring Partners) */}
            <section className="py-12 bg-white border-b border-slate-100" id="hiring-partners-carousel">
              <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-[10px] text-brand-silver font-bold uppercase tracking-wider mb-6">Our Certified Graduates Are Placed & Hired at Leading Tech Enterprises</p>
                
                {/* Carousel container */}
                <div className="overflow-hidden relative w-full h-12 flex items-center select-none" id="ticker-mask">
                  <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
                  <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
                  
                  <div className="partner-slide flex items-center gap-16 uppercase h-full whitespace-nowrap">
                    {ALL_PARTNER_LOGOS.map((item, idx) => {
                      const LogoComponent = item.component;
                      return (
                        <div key={`logo-p1-${item.id}-${idx}`} className="opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 inline-block">
                          <LogoComponent className="h-6" />
                        </div>
                      );
                    })}
                    {/* Double elements for gapless loop */}
                    {ALL_PARTNER_LOGOS.map((item, idx) => {
                      const LogoComponent = item.component;
                      return (
                        <div key={`logo-p2-${item.id}-${idx}`} className="opacity-75 hover:opacity-100 hover:scale-105 transition-all duration-300 inline-block">
                          <LogoComponent className="h-6" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Success Metrics Panel */}
            <section className="py-12 bg-slate-50 border-b border-slate-100" id="counters-metrics-pane">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: "10,000+", label: "Trainees Skill-Upgraded", desc: "Global Career Transitions" },
                  { value: "500+", label: "Remote Internship Positions", desc: "With Industry Stipends" },
                  { value: "300+", label: "Tech Hiring Affiliates", desc: "Corporate Recruiting Network" },
                  { value: "95%", label: "Placement Satisfaction Rate", desc: "Verified Course Assessments" }
                ].map((m, idx) => (
                  <div key={idx} className="text-center md:text-left space-y-1.5" id={`metric-counter-${idx}`}>
                    <h3 className="text-3xl md:text-4xl font-display font-black text-brand-deep leading-none">{m.value}</h3>
                    <p className="text-xs font-bold text-slate-800">{m.label}</p>
                    <p className="text-[10px] text-gray-500 leading-tight">{m.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Section: Dynamic AI recommendations entry hook */}
            <div className="py-8 bg-gradient-to-r from-brand-deep to-brand-electric text-white shrink-0 text-center relative" id="ai-anchor-cta">
              <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="p-2.5 rounded-xl bg-white/10 text-white shrink-0">
                    <Sparkles className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-display">Unsure Which Upskill Agenda Fits Your Career Target?</h4>
                    <p className="text-xs text-white/80">Input your unique skills and let Aptiora's Counselor AI draft your continuous learning path.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById("ai-advisor-section");
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-slate-50 text-brand-deep font-bold text-xs px-5 py-2.5 rounded-lg transition-transform hover:scale-105"
                >
                  Diagnose Profile Now
                </button>
              </div>
            </div>

            {/* Section 1: Featured Courses Highlight */}
            <section className="py-20 bg-white" id="featured-courses-preview">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">Aptiora Classroom Matrix</span>
                    <h2 className="text-2.5xl md:text-3xl font-display font-black text-slate-900 tracking-tight">Featured Engineering & Strategy Syllabi</h2>
                  </div>
                  <button 
                    onClick={() => setCurrentTab("courses")} 
                    className="text-brand-deep hover:text-brand-electric font-bold text-xs flex items-center gap-1 md:mt-0 mt-3 hover:underline"
                  >
                    View All 7 Certification Tracks <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 3 Prominent Course Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {SAMPLE_COURSES.slice(0, 3).map(c => (
                    <div 
                      key={c.id} 
                      className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer hover:border-brand-deep/30"
                      id={`home-course-${c.id}`}
                      onClick={() => setActiveEnrollModal(c)}
                    >
                      <div>
                        {/* Course Header */}
                        <div className="flex items-center justify-between mb-4 text-[10px]">
                          <span className="bg-brand-deep/5 text-brand-deep px-2 py-0.5 rounded font-bold">{c.category}</span>
                          <span className="text-brand-silver font-semibold">{c.code}</span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 font-display mb-2 group-hover:text-brand-deep transition-colors line-clamp-1">{c.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-3">{c.desc}</p>
                      </div>

                      <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[10.5px] text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-brand-silver" />
                          <span>{c.duration}</span>
                          <span className="mx-1">•</span>
                          <span>{c.level}</span>
                        </div>
                        <span className="text-[11px] font-bold text-brand-deep group-hover:underline">Quick Look</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 2: Internship Programs Highlight */}
            <section className="py-20 bg-slate-50 border-t border-slate-100" id="gain-world-experience">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider block w-max mx-auto mb-3 border border-emerald-200">Gain Real-World Experience</span>
                  <h2 className="text-3xl font-display font-black text-slate-900 tracking-tight">Aptiora Global Remote Apprenticeship Board</h2>
                  <p className="text-slate-600 text-xs md:text-sm mt-3">
                    Unlock exclusive 3-month collaborative workspace internships in partner startups and agencies. Learn Agile team sprints, complete live repository projects, and add verified placement credentials.
                  </p>
                </div>

                {/* Left checklist, Right list pattern */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  
                  {/* Features Column */}
                  <div className="lg:col-span-5 space-y-6" id="internship-value-checklist">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-5">
                      <h4 className="text-md font-bold font-display text-slate-900">Internship Core Deliverables</h4>
                      <div className="space-y-4 text-xs text-slate-600">
                        <div className="flex gap-3 items-start">
                          <div className="p-1 rounded-md bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">Fully Remote & Flexible</span>
                            <p className="text-[11px]">Collaborate comfortably from anywhere with standard asynchronous Slack and Git sprints.</p>
                          </div>
                        </div>

                        <div className="flex gap-3 items-start">
                          <div className="p-1 rounded-md bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">Active Team Sprints & Mentorship</span>
                            <p className="text-[11px]">Assigned to senior technical staff who audit code repositories and review sprint updates.</p>
                          </div>
                        </div>

                        <div className="flex gap-3 items-start">
                          <div className="p-1 rounded-md bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">Placement Assistance & Reference</span>
                            <p className="text-[11px]">Receive a physical signed completion certificate alongside corporate recommendation letters.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setCurrentTab("internships")}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                    >
                      Browse Open Job Roles <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Open roles list panel */}
                  <div className="lg:col-span-7 space-y-4" id="internships-sample-stack">
                    {SAMPLE_INTERNSHIPS.slice(0, 2).map(item => (
                      <div 
                        key={item.id} 
                        className="bg-white p-5 rounded-xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-brand-electric/30 transition-all text-left"
                        onClick={() => setActiveApplyModal(item)}
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">{item.stipend}</span>
                            <span className="text-[10px] text-gray-500">{item.duration}</span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 font-display">{item.title}</h4>
                          <div className="text-[11px] text-slate-600 flex items-center gap-2 pt-1 font-medium">
                            <span className="flex items-center gap-1.5">{getCompanyLogo(item.company)}</span>
                            <span className="text-slate-300">|</span>
                            <span className="text-slate-500 font-sans">{item.company}</span>
                          </div>
                        </div>
                        <button 
                          className="px-4 py-2 bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold rounded-lg transition-colors shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveApplyModal(item);
                          }}
                        >
                          Send Application
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </section>

            {/* Section 4: Why Choose Aptiora */}
            <section className="py-20 bg-white" id="why-choose-us">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">UNIFIED PROFESSIONAL ECOSYSTEM</span>
                  <h2 className="text-2.5xl md:text-3xl font-display font-black text-slate-900 tracking-tight">Engineered for Workforce Readiness</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { icon: <BookOpen className="w-5 h-5" />, title: "Industry-Relevant Curriculum", label: "Syllabi structured strictly around current market requirements and modern toolstacks like PyTorch or Figma." },
                    { icon: <Users className="w-5 h-5" />, title: "Expert Professional Mentors", label: "Taught by corporate practitioners who have launched products at tier-1 startups and tech bureaus." },
                    { icon: <Terminal className="w-5 h-5" />, title: "Collaborative Live Workspaces", label: "Gain exposure playing actual development workflows, code reviews, and project management pipelines." },
                    { icon: <Briefcase className="w-5 h-5" />, title: "Direct Internship Opportunities", label: "No generic training. Qualified graduates are matched to remote internship roles immediately." },
                    { icon: <Target className="w-5 h-5" />, title: "Customized Career Guidance", label: "Utilize counselor AI systems to fine-tune resume layout highlights, tech stack targets, and skill matrices." },
                    { icon: <ShieldCheck className="w-5 h-5" />, title: "Corporate Placement Support", label: "Enjoy private hiring access, partner recommendations, portfolio templates, and mock whiteboard loops." }
                  ].map((card, index) => (
                    <div key={index} className="p-6 bg-slate-50 rounded-2xl text-left space-y-4 border border-slate-100" id={`feature-item-${index}`}>
                      <div className="w-10 h-10 rounded-xl bg-brand-deep/10 text-brand-deep flex items-center justify-center">
                        {card.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 font-display mb-1">{card.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-normal">{card.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 8: Learning Process Timeline */}
            <section className="py-20 bg-slate-50 border-t border-b border-slate-100" id="learning-process-timeline">
              <div className="max-w-7xl mx-auto px-6 text-center">
                <div className="max-w-2xl mx-auto mb-16">
                  <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">Aptiora Pipeline</span>
                  <h2 className="text-2.5xl md:text-3xl font-display font-black text-slate-900 tracking-tight">Our 5-Step Workforce Pipeline</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-left relative">
                  {[
                    { step: "1", title: "Choose Program", desc: "Select a high-grade certification syllabus using AI recommendation vectors." },
                    { step: "2", title: "Learn Skills", desc: "Complete expert-led modules, live coding workshops, and code reviews." },
                    { step: "3", title: "Complete Projects", desc: "Build comprehensive portfolio applications that demonstrate market skill." },
                    { step: "4", title: "Get Internship", desc: "Get placed inside 3-month remote sprints. Accumulate professional hours." },
                    { step: "5", title: "Launch Career", desc: "Share verified completions with partner systems. Land full-time placement." }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-slate-100 relative shadow-sm" id={`timeline-step-${idx}`}>
                      <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-brand-deep text-white font-bold text-[11px] flex items-center justify-center shadow-md">
                        {item.step}
                      </div>
                      <div className="pt-2">
                        <h4 className="text-xs font-bold text-slate-900 font-display mb-1">{item.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 6: Testimonials Slider */}
            <section className="py-20 bg-white" id="student-testimonials">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1 font-sans">Verified Alumni Reviews</span>
                  <h2 className="text-2.5xl md:text-3xl font-display font-black text-slate-900 tracking-tight">Career Acceleration Journeys</h2>
                </div>

                {/* Slides Box */}
                <div className="max-w-3xl mx-auto bg-slate-50 p-6 md:p-10 rounded-3xl border border-slate-100 text-left relative" id="testimonial-slider-frame">
                  <div className="absolute top-6 right-6 text-slate-200">
                    <span className="font-serif text-6xl leading-none select-none">“</span>
                  </div>

                  <div className="space-y-6">
                    <p className="text-sm md:text-base text-slate-700 italic leading-relaxed">
                      "{SUCCESS_STORY_SLIDES[activeTestimonial].quote}"
                    </p>

                    <div className="flex items-center gap-4 pt-4 border-t border-slate-200/50">
                      <img 
                        src={SUCCESS_STORY_SLIDES[activeTestimonial].avatar} 
                        alt={SUCCESS_STORY_SLIDES[activeTestimonial].name} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-brand-deep/20"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{SUCCESS_STORY_SLIDES[activeTestimonial].name}</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{SUCCESS_STORY_SLIDES[activeTestimonial].role}</p>
                        <span className="text-[9px] text-emerald-600 font-medium block mt-0.5">✓ {SUCCESS_STORY_SLIDES[activeTestimonial].verified}</span>
                      </div>
                    </div>
                  </div>

                  {/* Dot navigators */}
                  <div className="flex justify-start gap-1.5 mt-6">
                    {SUCCESS_STORY_SLIDES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTestimonial(i)}
                        className={`w-2 h-2 rounded-full transition-all ${activeTestimonial === i ? "bg-brand-deep w-5" : "bg-slate-300"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* AI Advisor Integrated Form component */}
            <CareerAIEngine 
              onActionEnroll={(courseId) => {
                const c = SAMPLE_COURSES.find(item => item.id === courseId);
                if (c) setActiveEnrollModal(c);
              }}
              onActionApply={(internshipId) => {
                const i = SAMPLE_INTERNSHIPS.find(item => item.id === internshipId);
                if (i) setActiveApplyModal(i);
              }}
              isLoggedIn={isLoggedIn}
              onOpenLogin={() => setLoginModalOpen(true)}
            />

          </div>
        )}

        {/* ==================================================== */}
        {/* PAGE 2: COURSES VIEW                                  */}
        {/* ==================================================== */}
        {currentTab === "courses" && (
          <div id="courses-view" className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn text-left">
            <div className="mb-10 text-left">
              <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">Aptiora Digital Catalog</span>
              <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Interactive Certifications Matrix</h1>
              <p className="text-xs text-slate-500 mt-2">Filter premium modules aligned around modern agile technical stacks.</p>
            </div>

            {/* Search and Filters Strip */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between mb-8 shadow-sm">
              <div className="relative w-full md:w-80">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Search className="w-4.5 h-4.5" />
                </span>
                <input
                  type="text"
                  id="course-search"
                  name="courseSearch"
                  aria-label="Search courses"
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  placeholder="Search course title or tech..."
                  className="w-full bg-slate-50 text-xs px-3.5 py-2.5 pl-9.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep"
                />
              </div>

              {/* Tag Pill Filters */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <span className="text-[10px] text-brand-silver font-bold uppercase tracking-wider mr-2">Category:</span>
                {["All", "AI & ML", "Data Science", "Web Development", "Cybersecurity", "UI/UX Design"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCourseCat(cat)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                      selectedCourseCat === cat 
                        ? "bg-brand-deep text-white shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid output */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="catalog-list">
              {SAMPLE_COURSES
                .filter(item => {
                  const checkSearch = item.title.toLowerCase().includes(courseSearch.toLowerCase()) || item.desc.toLowerCase().includes(courseSearch.toLowerCase());
                  const checkCat = selectedCourseCat === "All" || item.category === selectedCourseCat;
                  return checkSearch && checkCat;
                })
                .map(c => {
                  const isEnrolled = enrolledCourses.includes(c.id);
                  return (
                    <div 
                      key={c.id} 
                      className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative"
                      id={`course-item-card-${c.id}`}
                    >
                      {isEnrolled && (
                        <div className="absolute top-4 right-4 bg-brand-deep/10 text-brand-deep px-2 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Enrolled
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2 mb-4 text-[10px]">
                          <span className="bg-brand-deep/5 text-brand-deep px-2.5 py-0.5 rounded font-bold">{c.category}</span>
                          <span className="text-gray-400">{c.code}</span>
                        </div>
                        <h3 className="text-base font-bold text-slate-950 font-display mb-2 group-hover:text-brand-deep transition-colors">{c.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed mb-6 line-clamp-3">{c.desc}</p>
                      </div>

                      <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2 text-[10.5px] text-slate-500">
                          <span className="font-medium bg-slate-100 px-2 py-1 rounded text-slate-600">{c.duration}</span>
                          <span className="font-medium">{c.level}</span>
                        </div>
                        <button
                          id={`enroll-btn-${c.id}`}
                          onClick={() => setActiveEnrollModal(c)}
                          className="px-3.5 py-2 rounded-lg bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold transition-all shadow-sm"
                        >
                          Details & Register
                        </button>
                      </div>
                    </div>
                  );
                })}

              {SAMPLE_COURSES.filter(item => {
                const checkSearch = item.title.toLowerCase().includes(courseSearch.toLowerCase()) || item.desc.toLowerCase().includes(courseSearch.toLowerCase());
                const checkCat = selectedCourseCat === "All" || item.category === selectedCourseCat;
                return checkSearch && checkCat;
              }).length === 0 && (
                <div className="col-span-1 md:col-span-3 bg-slate-50 p-12 text-center rounded-2xl border border-dashed border-slate-200">
                  <p className="text-sm font-semibold text-slate-600">No courses match your current search filters.</p>
                  <button 
                    onClick={() => { setCourseSearch(""); setSelectedCourseCat("All"); }}
                    className="text-xs text-brand-deep font-bold underline mt-2 block mx-auto"
                  >
                    Clear Filter Rules
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* PAGE 3: INTERNSHIPS VIEW                            */}
        {/* ==================================================== */}
        {currentTab === "internships" && (
          <div id="internships-view" className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn text-left">
            <div className="mb-10 text-left">
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider block w-max mb-2">Gain Real-World Experience</span>
              <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Apprenticeship & Project Sprints</h1>
              <p className="text-xs text-slate-500 mt-2">Unlock 3-month collaborative placements in technical agencies. Sprints are audited and certified.</p>
            </div>

            {/* Quick stats and apply workflow banner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
              
              {/* Stat Card */}
              <div className="lg:col-span-8 bg-gradient-to-r from-brand-deep/5 to-brand-electric/5 border border-brand-electric/25 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-brand-deep font-display mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-electric" /> Remote Internship Standard
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed max-w-2xl">
                    Every matched intern is assigned to a developer team working on production repos. Sprints are logged, completion letters are signed, and select corporations offer direct transition conversion based on performance audits.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/50 mt-4 text-xs font-semibold">
                  <div>
                    <span className="text-[10px] text-slate-400 block tracking-wider uppercase font-medium">AVERAGE STIPEND</span>
                    <span className="text-slate-800">$600 - $900 / Month</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block tracking-wider uppercase font-medium">MENTOR RATIO</span>
                    <span className="text-slate-800">1-on-3 Personal Sprints</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block tracking-wider uppercase font-medium">CONVERSION RATE</span>
                    <span className="text-slate-800">82% Full-time placements</span>
                  </div>
                </div>
              </div>

              {/* Instructions Sidebar Card */}
              <div className="lg:col-span-4 bg-white border border-slate-100 p-6 rounded-2xl flex flex-col justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider block">Minimum Gate Criteria</h4>
                <div className="text-[11px] text-slate-600 space-y-1.5 mt-3">
                  <p>✓ Active completion of corresponding Course syllabus</p>
                  <p>✓ Successful submission of Git-backed capstone product</p>
                  <p>✓ Positive mentor evaluation rating above 80%</p>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] text-slate-500 font-bold">Admissions Pool Active</span>
                </div>
              </div>
            </div>

            {/* List with live check state */}
            <div className="space-y-4" id="internships-list">
              {SAMPLE_INTERNSHIPS.map(item => {
                const application = appliedInternships.find(app => app.id === item.id);
                return (
                  <div 
                    key={item.id} 
                    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-deep/20 transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
                    id={`intern-card-${item.id}`}
                  >
                    <div className="space-y-2 flex-1 text-left">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[9.5px] bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">{item.stipend}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                          <Clock className="w-3.5 h-3.5 text-slate-400" /> {item.duration}
                        </span>
                      </div>
                      <h3 className="text-md font-bold text-slate-900 font-display">{item.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.details}</p>
                      
                      <div className="flex items-center gap-2 pt-1">
                        <div className="text-[11px] text-slate-600 flex items-center gap-2 font-medium">
                          <span className="flex items-center gap-1.5">{getCompanyLogo(item.company)}</span>
                          <span className="text-slate-300">|</span>
                          <span className="text-slate-600 font-sans font-semibold">{item.company}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full lg:w-auto">
                      {application ? (
                        <div className="text-right bg-emerald-50 text-emerald-700 px-4 py-2.5 rounded-xl border border-emerald-100 text-xs">
                          <span className="font-bold flex items-center gap-1 justify-end">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Applied
                          </span>
                          <p className="text-[10px] text-slate-500 mt-1">{application.status}</p>
                        </div>
                      ) : (
                        <button
                          onClick={() => setActiveApplyModal(item)}
                          className="bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold px-5 py-3 rounded-xl transition-all shadow-md shadow-brand-deep/15 w-full text-center"
                        >
                          Apply Internship Sprints
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* PAGE 4: UPSKILLING VIEW                               */}
        {/* ==================================================== */}
        {currentTab === "upskills" && (
          <div id="upskills-view" className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn text-left">
            <div className="mb-10 text-left">
              <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">Aptiora Custom Trackways</span>
              <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Stay Ahead of Industry Trends</h1>
              <p className="text-xs text-slate-500 mt-2">Transition from non-tech boundaries or acquire specialized executive leadership patterns.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">
              {/* High impact graphic row */}
              <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between shadow-lg">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-deep/20 rounded-full blur-3xl" />
                
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-deep/30 text-brand-electric text-xs font-semibold border border-brand-electric/25">
                    <Target className="w-3.5 h-3.5" />
                    <span>GUARANTEED CAREER TRANSITION MATRIX</span>
                  </div>
                  <h2 className="text-2.5xl font-display font-bold leading-tight">We Bridge Traditional Careers To Digital Engineering Centers</h2>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                    Our customized upskilling blueprints combine curriculum masterclass lectures with active remote team assignments, designed intentionally for career switchers and graduates.
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800 mt-6 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-electric" /> Resume refactoring with counselor suggestions
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-electric" /> Weekly live mock whiteboard assessment drills
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-electric" /> Direct recruitment conversion references
                  </div>
                </div>
              </div>

              {/* Standard Programs column */}
              <div className="space-y-4">
                {SAMPLE_UPSKILLS.map(u => (
                  <div key={u.id} className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-brand-electric/30 transition-all flex flex-col justify-between" id={`upskill-outline-${u.id}`}>
                    <div className="text-left space-y-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold uppercase tracking-wider text-brand-deep bg-brand-deep/5 px-2 py-0.5 rounded">{u.format}</span>
                        <span className="text-slate-400 font-semibold">{u.duration}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 font-display">{u.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{u.desc}</p>
                    </div>

                    <div className="border-t border-slate-100 pt-3 mt-4 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500 font-medium">Fits: <strong className="text-slate-700 font-semibold">{u.target}</strong></span>
                      <button 
                        onClick={() => {
                          showToast(`Upskill catalog requested for ${u.title}. Brochure downloaded!`);
                        }}
                        className="text-brand-deep hover:text-brand-electric font-bold transition-colors flex items-center gap-1 text-[11px]"
                      >
                        <Download className="w-3.5 h-3.5" /> Download Syllabus Catalog
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* AI placement engine section hook */}
            <div className="py-12 bg-white rounded-3xl border border-slate-100 text-center shadow-sm relative overflow-hidden" id="diagnost-cta-section">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-deep/5 rounded-full blur-3xl pointer-events-none" />
              <div className="relative max-w-2xl mx-auto px-6 space-y-5">
                <div className="w-12 h-12 rounded-full bg-brand-deep/10 text-brand-deep flex items-center justify-center mx-auto animate-pulse">
                  <Sparkles className="w-6 h-6 text-brand-deep" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-display">Generate Your Customized Continuous Track</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-lg mx-auto">
                  Our advanced carrier parser algorithm automatically maps your specific skill assets and goals into the highest value syllabus and apprenticeship combination.
                </p>
                <button
                  onClick={() => {
                    const el = document.getElementById("ai-advisor-section");
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md shadow-brand-deep/15"
                >
                  Diagnose Profile Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* PAGE 5: STUDENT PORTAL (DASHBOARD)                   */}
        {/* ==================================================== */}
        {currentTab === "dashboard" && (
          <div id="student-portal-view" className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn text-left">
            
            {isLoggedIn ? (
              <div className="space-y-10" id="portal-logged-in-space">
                
                {/* Welcome Card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between shadow-sm">
                  <div className="flex items-center gap-4 text-left">
                    <img 
                      src={studentDetails.avatar} 
                      alt={studentDetails.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-brand-deep/20 shadow"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="text-xl md:text-2xl font-display font-black text-slate-900">Welcome back, {studentDetails.name}!</h1>
                        <span className="text-[10px] bg-brand-deep/10 text-brand-deep px-2 py-0.5 rounded-full font-bold">Standard Member</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Continuous Track: {studentDetails.email} • Registered Since June 15, 2026</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <button
                      onClick={() => showToast("Enrolled student syllabus package generated! Sync successful.")}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl transition-all w-full md:w-auto text-center border border-slate-200"
                    >
                      Export Profile Resume
                    </button>
                  </div>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "ENROLLED CERTIFICATIONS", val: enrolledCourses.length, desc: "Active video & exam syllabus" },
                    { label: "JOB APPLICATIONS", val: appliedInternships.length, desc: "Sprints / Workspace audits" },
                    { label: "MOCK ASSESSMENT DRILLS", val: "2 Completed", desc: "Technical screening readiness" },
                    { label: "MENTOR Sprint Hours", val: "18 Hrs Logged", desc: "Asynchronous Slack support" }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm" id={`dashboard-stat-${i}`}>
                      <span className="text-[9px] text-brand-silver font-bold uppercase tracking-wider block mb-1">{stat.label}</span>
                      <h3 className="text-2xl font-display font-black text-brand-deep">{stat.val}</h3>
                      <p className="text-[10px] text-slate-500 mt-1 leading-tight">{stat.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Left Side Active Syllabi, Right Side Applied Pipelines */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: My Courses */}
                  <div className="lg:col-span-7 space-y-6" id="dashboard-courses-section">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4 shadow-sm text-left">
                      <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-1.5 border-b border-slate-100 pb-3">
                        <BookOpen className="w-4.5 h-4.5 text-brand-deep" />
                        Active Classroom Certifications
                      </h3>

                      {enrolledCourses.length === 0 ? (
                        <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                          <p className="text-xs text-slate-500">You are not cataloged inside any active syllabus yet.</p>
                          <button 
                            onClick={() => setCurrentTab("courses")}
                            className="bg-brand-deep text-white font-bold text-xs px-4 py-2 rounded-lg mt-3"
                          >
                            Browse Course Matrix
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {enrolledCourses.map(id => {
                            const c = SAMPLE_COURSES.find(item => item.id === id);
                            if (!c) return null;
                            return (
                              <div key={id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5 hover:border-brand-deep/20 transition-all text-left" id={`enrolled-class-${id}`}>
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-bold text-slate-900">{c.title}</span>
                                  <span className="text-brand-deep font-bold font-mono">{c.code}</span>
                                </div>
                                <div className="flex items-center justify-between text-[10px] text-slate-500">
                                  <span>Continuous learning track | Standard Certificate Upgrade</span>
                                  <span>2 of 10 Modules completed</span>
                                </div>
                                {/* progress bar */}
                                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                                  <div className="bg-brand-deep h-full rounded-full" style={{ width: '20%' }} />
                                </div>
                                <div className="pt-2 flex justify-between items-center text-[10.5px]">
                                  <span className="text-brand-silver font-medium">Allocated hours: {c.duration}</span>
                                  <button 
                                    onClick={() => showToast(`Opening virtual workspace and video modules for ${c.title}...`)}
                                    className="text-brand-deep font-bold hover:underline"
                                  >
                                    Review Syllabus Portal
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Applications Tracker */}
                  <div className="lg:col-span-5 space-y-6" id="dashboard-internships-section">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4 shadow-sm text-left">
                      <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-1.5 border-b border-slate-100 pb-3">
                        <Briefcase className="w-4.5 h-4.5 text-emerald-600" />
                        Workspace Internship Pipelines
                      </h3>

                      {appliedInternships.length === 0 ? (
                        <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                          <p className="text-xs text-slate-500">You have no pending remote workspace proposals.</p>
                          <button 
                            onClick={() => setCurrentTab("internships")}
                            className="bg-brand-deep text-white font-bold text-xs px-4 py-2 rounded-lg mt-3"
                          >
                            Browse Open Internships
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {appliedInternships.map(app => {
                            const intern = SAMPLE_INTERNSHIPS.find(i => i.id === app.id);
                            if (!intern) return null;
                            return (
                              <div key={app.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2" id={`applied-intern-${app.id}`}>
                                <div className="flex items-center justify-between text-xs">
                                  <span className="font-bold text-slate-900 leading-tight">{intern.title}</span>
                                  <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full font-bold">ACTIVE</span>
                                </div>
                                <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-0.5">
                                  <span className="flex items-center gap-1.5">{getCompanyLogo(intern.company)}</span>
                                  <span className="text-slate-300">|</span>
                                  <span className="text-slate-650 font-sans font-semibold">{intern.company}</span>
                                  <span className="text-slate-300">•</span>
                                  <span className="text-slate-500">Applied on {app.appliedOn}</span>
                                </div>
                                
                                <div className="pt-2">
                                  <span className="text-[9px] text-brand-silver font-bold uppercase tracking-wider block mb-1">CURRENT RECRUITMENT STATUS</span>
                                  <div className="flex items-center gap-2 p-2 bg-white rounded border border-slate-100">
                                    <span className="w-2.5 h-2.5 rounded-full bg-brand-electric animate-ping" />
                                    <span className="text-[11px] text-slate-800 font-bold">{app.status}</span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* Embed Advisor inside student space */}
                <CareerAIEngine 
                  onActionEnroll={handleEnroll}
                  onActionApply={handleApplyInternship}
                  isLoggedIn={isLoggedIn}
                  onOpenLogin={() => {}}
                />

              </div>
            ) : (
              <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-slate-100 shadow-xl text-center space-y-6" id="dashboard-logged-out-box">
                <div className="w-12 h-12 rounded-full bg-brand-deep/10 text-brand-deep flex items-center justify-center mx-auto">
                  <User className="w-6 h-6 text-brand-deep" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">Student Portal Authorization Required</h3>
                  <p className="text-xs text-slate-500 mt-2">Log into your continuous workspace account to view active syllabi, progress trackers, and internship application status.</p>
                </div>
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="w-full bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/20"
                >
                  Authorize Profile Space
                </button>
              </div>
            )}

          </div>
        )}

        {/* ==================================================== */}
        {/* PAGE 6: SUPPORT & ASSISTANCE                         */}
        {/* ==================================================== */}
        {currentTab === "support" && (
          <div id="assistance-view" className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn text-left">
            <div className="mb-10 text-left">
              <span className="text-[10px] font-bold text-brand-deep uppercase tracking-widest block mb-1">Admissions Office Desk</span>
              <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Support & Admissions Assistance</h1>
              <p className="text-xs text-slate-500 mt-2">Our technical counselors and admissions desk are ready to assist with your educational pathway.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column Contact Form */}
              <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-100 space-y-6 shadow-sm" id="conact-form-segment">
                <div>
                  <h3 className="text-md font-bold text-slate-900 font-display flex items-center gap-1.5 mb-1.5">
                    <Send className="w-4.5 h-4.5 text-brand-deep" /> Submit Ticket / Message to Admissions Desk
                  </h3>
                  <p className="text-xs text-slate-500">Expect a response within 12 business hours of submission.</p>
                </div>

                {contactFormSubmitted ? (
                  <div className="p-8 text-center bg-brand-deep/5 rounded-2xl border border-brand-electric/25 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-brand-deep mx-auto" />
                    <div>
                      <h4 className="text-base font-bold text-slate-900 font-display">Admissions Ticket Received</h4>
                      <p className="text-xs text-slate-500 mt-1">We have logged your query. Our academic counselor representatives will correspond at {studentDetails.email}.</p>
                    </div>
                    <button
                      onClick={() => setContactFormSubmitted(false)}
                      className="text-xs font-bold text-brand-deep hover:underline mt-2"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const name = formData.get("fullName") as string;
                    const email = formData.get("email") as string;
                    setStudentDetails(prev => ({
                      ...prev,
                      name: name || prev.name,
                      email: email || prev.email
                    }));
                    setContactFormSubmitted(true);
                    showToast("Ticket generated! Assigned query coordinator.");
                  }} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="support-fullName" className="block text-gray-500 font-semibold mb-1.5">Your Full Name</label>
                        <input
                          type="text"
                          id="support-fullName"
                          name="fullName"
                          required
                          defaultValue={studentDetails.name}
                          className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep"
                        />
                      </div>
                      <div>
                        <label htmlFor="support-email" className="block text-gray-500 font-semibold mb-1.5 font-sans">Contact Email</label>
                        <input
                          type="email"
                          id="support-email"
                          name="email"
                          required
                          defaultValue={studentDetails.email}
                          className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="support-track" className="block text-gray-500 font-semibold mb-1.5 text-xs">Primary Learning Area of Interest</label>
                      <select id="support-track" name="track" className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep">
                        <option>Choose Trackway</option>
                        <option>AI & Machine Learning Pathway</option>
                        <option>Market Intelligence & Advanced Analytics</option>
                        <option>Responsive Full-Stack Web Engineering</option>
                        <option>Cybersecurity, threat analysis, ethical hacking</option>
                        <option>UI/UX Prototyping and Figma wireframes</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="support-inquiry" className="block text-gray-500 font-semibold mb-1.5 text-xs">Describe your situation or program inquiries</label>
                      <textarea
                        id="support-inquiry"
                        name="inquiry"
                        required
                        rows={4}
                        placeholder="State your continuous training, goals, and experience details..."
                        className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-deep hover:bg-brand-electric text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/20"
                    >
                      Dispatch Support Request
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column Contacts info */}
              <div className="lg:col-span-5 space-y-6" id="office-contact-details">
                {/* Office Info card */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 text-left space-y-4 shadow-sm">
                  <h4 className="text-xs font-bold text-slate-900 tracking-wider uppercase">Virtual Head Office Coordinates</h4>
                  <div className="space-y-3.5 text-xs text-slate-600">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4.5 h-4.5 text-brand-deep shrink-0 mt-0.5" />
                      <span>Virtual Corporate Hub: Suite 120, Sand Hill Rd, Silicon Valley, CA, USA</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <HelpCircle className="w-4.5 h-4.5 text-brand-electric shrink-0 mt-0.5" />
                      <span>Admissions Email: admissions@aptiora.edu • support@aptiora.com</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="w-4.5 h-4.5 text-brand-silver shrink-0 mt-0.5" />
                      <span>Support Sprints: Everyday • 8:00 AM - 6:00 PM Pacific Standard Time</span>
                    </p>
                  </div>
                </div>

                {/* Live support highlight */}
                <div className="p-6 bg-gradient-to-tr from-brand-deep/5 to-brand-electric/5 border border-brand-electric/15 rounded-2xl text-left space-y-3.5">
                  <h4 className="text-xs font-bold text-brand-deep uppercase tracking-wider block">Live Instant Counselor Support</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Click the holographic chat bubble in the bottom right corner of this screen to immediately initiate an interactive conversation session. The Advisor is primed with our latest courses, requirements and scholarship details.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Global Bottom Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800" id="global-footer">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo and brief col */}
          <div className="md:col-span-4 space-y-3.5 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-brand-deep flex items-center justify-center text-white p-0.5">
                {/* Silver Metallic Infinity Logo SVG */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-white">
                  <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4Z" />
                </svg>
              </div>
              <span className="text-lg font-display font-black text-white tracking-tight">Aptiora.</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              A premium technical EdTech ecosystem focused on high-demand technology certifications, remote professional internships, and continuous upskilling.
            </p>
            <span className="text-[9.5px] text-slate-500 font-semibold block pt-2">© 2026 Aptiora Inc. All continuous roadmap rights reserved.</span>
          </div>

          {/* Core directories cols */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 text-left">
            <div>
              <h5 className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-1 rounded block w-max uppercase tracking-wider mb-3">Featured Courses</h5>
              <div className="space-y-1.5 text-xs text-slate-400">
                <p className="hover:text-white cursor-pointer" onClick={() => { setCurrentTab("courses"); setSelectedCourseCat("AI & ML"); }}>AI & Machine Learning</p>
                <p className="hover:text-white cursor-pointer" onClick={() => { setCurrentTab("courses"); setSelectedCourseCat("Web Development"); }}>Full-Stack Web Development</p>
                <p className="hover:text-white cursor-pointer" onClick={() => { setCurrentTab("courses"); setSelectedCourseCat("UI/UX Design"); }}>UI/UX Prototyping</p>
                <p className="hover:text-white cursor-pointer" onClick={() => { setCurrentTab("courses"); setSelectedCourseCat("Cybersecurity"); }}>Cybersecurity & Ethical Hacking</p>
              </div>
            </div>

            <div>
              <h5 className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-1 rounded block w-max uppercase tracking-wider mb-3 font-sans">Opportunities</h5>
              <div className="space-y-1.5 text-xs text-slate-400">
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentTab("internships")}>Remote Internships</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentTab("internships")}>Collaborative Sprints</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentTab("upskills")}>Executive Training</p>
                <p className="hover:text-white cursor-pointer" onClick={() => setCurrentTab("upskills")}>Career Transitions</p>
              </div>
            </div>

            <div>
              <h5 className="text-[10px] bg-slate-800 text-slate-300 font-bold px-2 py-1 rounded block w-max uppercase tracking-wider mb-3">Newsletter</h5>
              <div className="space-y-2.5">
                <p className="text-[10px] text-slate-400 leading-tight">Get latest workspace alerts and opens.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    id="newsletter-email-input"
                    name="newsletterEmail"
                    aria-label="Newsletter email address"
                    placeholder="trainee@gmail.com" 
                    defaultValue={studentDetails.email}
                    className="bg-slate-800 text-[10px] text-white px-2.5 py-1.5 rounded focus:outline-none flex-1 border border-transparent"
                  />
                  <button 
                    onClick={() => {
                      const input = document.getElementById("newsletter-email-input") as HTMLInputElement;
                      const val = input?.value || studentDetails.email;
                      setStudentDetails(prev => ({ ...prev, email: val }));
                      showToast(`Subscribed ${val} to Aptiora release streams!`);
                    }}
                    className="bg-brand-deep text-white font-bold text-[10px] px-2.5 rounded hover:bg-brand-electric"
                  >
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating counselors live support bubble */}
      <LiveChat />

      {/* ==================================================== */}
      {/* MODALS LAYER                                         */}
      {/* ==================================================== */}

      {/* 1. Modal: Course Enrollment Confirmation Detail */}
      <AnimatePresence>
        {activeEnrollModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl relative overflow-hidden border border-slate-100 text-left"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setActiveEnrollModal(null)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-semibold p-1 bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-brand-deep/5 text-brand-deep rounded-xl">
                    <BookOpen className="w-5 h-5 text-brand-deep" />
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-silver font-bold uppercase tracking-wider">{activeEnrollModal.code} • Certification</span>
                    <h3 className="text-base font-bold text-slate-900 font-display">{activeEnrollModal.title}</h3>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2.5 text-xs text-slate-700">
                  <p><strong>Outline:</strong> {activeEnrollModal.desc}</p>
                  <p><strong>Duration Coursework:</strong> {activeEnrollModal.duration} (Asynchronous + Weekly Sprints)</p>
                  <p><strong>Student Base Level:</strong> {activeEnrollModal.level}</p>
                </div>

                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-800">What is included on completed checkout?</h4>
                  <p className="text-slate-600">✓ Personalized interactive dashboard with 12 modules</p>
                  <p className="text-slate-600">✓ Automatic entry into our priority remote internship pool upon completion</p>
                  <p className="text-slate-600">✓ 1-on-1 resume optimization evaluation session with Counselor AI</p>
                </div>

                <div className="pt-4 border-t border-slate-150 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => handleEnroll(activeEnrollModal.id)}
                    className="flex-1 bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/25 text-center"
                  >
                    Confirm Certification Entry
                  </button>
                  <button
                    onClick={() => setActiveEnrollModal(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl transition-all text-center"
                  >
                    Cancel Look
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Modal: Internship Application Form */}
      <AnimatePresence>
        {activeApplyModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white max-w-xl w-full rounded-2xl p-6 shadow-2xl relative overflow-hidden border border-slate-100 text-left"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setActiveApplyModal(null)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-semibold p-1 bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-emerald-600 bg-emerald-100/60 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{activeApplyModal.stipend}</span>
                    <h3 className="text-base font-bold text-slate-900 font-display mt-0.5">{activeApplyModal.title}</h3>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 space-y-2">
                  <p><strong>Primary Host Host:</strong> {activeApplyModal.company}</p>
                  <p><strong>Duration Sprint:</strong> {activeApplyModal.duration} Remote Sprints</p>
                  <p><strong>Detail Sprints:</strong> {activeApplyModal.details}</p>
                </div>

                {/* Simulated file upload or notes */}
                <div className="space-y-3.5 text-xs text-left">
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Assigned Resume PDF File:</label>
                    <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <FileText className="w-4 h-4 text-brand-deep" />
                      <span className="text-slate-700 font-semibold flex-1">{proposalResumeFile}</span>
                      <span className="text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">Pre-uploaded</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="proposal-notes" className="block text-slate-500 font-semibold mb-1">Proposal Sprints Notes (Optional):</label>
                    <textarea
                      id="proposal-notes"
                      name="proposalNotes"
                      rows={3}
                      value={proposalNotes}
                      onChange={(e) => setProposalNotes(e.target.value)}
                      placeholder="Share relevant github repositories, capstones, or brief reasons why you'd excel in this cohort..."
                      className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep text-xs resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => handleApplyInternship(activeApplyModal.id)}
                    className="flex-1 bg-brand-deep hover:bg-brand-electric text-white text-xs font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/20 text-center"
                  >
                    Confirm Proposal Dispatch
                  </button>
                  <button
                    onClick={() => setActiveApplyModal(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-3 px-4 rounded-xl transition-all text-center"
                  >
                    Cancel Application
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Modal: Quick Student Portal Login */}
      <AnimatePresence>
        {loginModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white max-w-md w-full rounded-2xl p-6 shadow-2xl relative overflow-hidden border border-slate-100 text-left"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setLoginModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-semibold p-1 bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-brand-deep/15 text-brand-deep flex items-center justify-center mx-auto mb-3">
                    <User className="w-5 h-5 text-brand-deep" />
                  </div>
                  <h3 className="text-md font-bold text-slate-900 font-display">Aptiora Workspace Login</h3>
                  <p className="text-[11px] text-slate-500 mt-1">Access your continuous learning matrix and syllabus tracks.</p>
                </div>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const email = formData.get("loginEmail") as string;
                  setStudentDetails(prev => ({
                    ...prev,
                    email: email || prev.email
                  }));
                  setIsLoggedIn(true);
                  showToast(`Welcome back to your workspace space! Dashboard synced.`);
                  setLoginModalOpen(false);
                }} className="space-y-4 text-xs">
                  <div>
                    <label htmlFor="login-email" className="block text-slate-500 font-semibold mb-1">Standard Contact Email</label>
                    <input
                      type="email"
                      id="login-email"
                      name="loginEmail"
                      required
                      defaultValue={studentDetails.email}
                      className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep"
                    />
                  </div>

                  <div>
                    <label htmlFor="login-password" className="block text-slate-500 font-semibold mb-1 font-sans">Authorized Password</label>
                    <input
                      type="password"
                      id="login-password"
                      name="loginPassword"
                      required
                      defaultValue="••••••••"
                      className="w-full bg-slate-50 rounded-xl border border-slate-200 p-3 text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-brand-deep/45 focus:border-brand-deep"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-deep hover:bg-brand-electric text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-deep/20 text-center"
                  >
                    Confirm Sign-In credentials
                  </button>
                </form>

                <div className="text-center pt-2">
                  <p className="text-[10px] text-slate-400">By logging in, you accept standard admissions workspace terms.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
