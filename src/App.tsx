import React, { useState } from "react";
import { 
  Phone, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  Users, 
  Compass, 
  BookOpen, 
  HeartHandshake, 
  HelpCircle,
  Copy,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types for the Interactive Plan Helper
type NDISGoalType = "providers" | "agreements" | "skills" | "conflict" | "review";
type NDISManagementType = "plan" | "self";

export default function App() {
  // Mobile menu or interactive states
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<NDISGoalType>("providers");
  const [managementType, setManagementType] = useState<NDISManagementType>("plan");
  
  // Intake Form states
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    ndisNumber: "",
    planStatus: "Current NDIS Plan Approved",
    message: ""
  });

  // Detailed Referral Form states
  const [referralSubmitted, setReferralSubmitted] = useState(false);
  const [referralData, setReferralData] = useState({
    refName: "",
    refEmail: "",
    refPhone: "",
    refOrg: "",
    refRelation: "self", // self, family, coordinator, lac, gp_therapist, support_worker
    partName: "",
    partDOB: "",
    partNdisNum: "",
    partEmail: "",
    partPhone: "",
    partManagement: "plan", // plan or self
    partDisability: "",
    partGoals: "",
    providersGoal: false,
    agreementsGoal: false,
    skillsGoal: false,
    conflictGoal: false,
    reviewGoal: false
  });

  const businessPhone = "+61478538578";
  const formattedPhone = "+61 478 538 578";
  const businessEmail = "chandermohanndis@gmail.com";
  const businessAddress = "1550 Albany Hwy, Beckenham, 6107, WA";
  const mapQueryUrl = "https://www.google.com/maps/search/?api=1&query=1550+Albany+Hwy%2C+Beckenham%2C+6107%2C+WA";

  const copyAddressToClipboard = () => {
    navigator.clipboard.writeText(businessAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const servicesList = [
    {
      id: "providers",
      title: "Understanding & Connecting with NDIS Providers",
      icon: Compass,
      description: "Support coordinators help participants understand their NDIS plan and connect them with the appropriate providers and services that align with their personal goals.",
      bullets: [
        "Simplify NDIS plan acronyms and funding categories",
        "Source credible local Perth NDIS providers",
        "Match specialists to your individual therapeutic and physical needs",
        "Arrange initial introductions and check suitability"
      ]
    },
    {
      id: "agreements",
      title: "Setting Up Service Agreements & Bookings",
      icon: FileText,
      description: "We assist in establishing highly transparent service agreements and service bookings to ensure that participants receive reliable, continuous support.",
      bullets: [
        "Establish clear agreements with providers on delivery expectations",
        "Prevent hidden fees and check hourly rate compliance",
        "Create proper service bookings within the NDIS Myplace portal",
        "Ensure appropriate hours allocation for each support category"
      ]
    },
    {
      id: "skills",
      title: "Building Skills for Independent Management",
      icon: BookOpen,
      description: "Support coordinators help participants build the confidence and skills to manage their own NDIS plans and supports more independently over time.",
      bullets: [
        "Learn how to review provider invoices and monitor balances",
        "Understand self-direction options and choice of providers",
        "Build coordination skills to confidently lead your support structure",
        "Prepare step-by-step for complete self-management transition"
      ]
    },
    {
      id: "conflict",
      title: "Resolving Conflicts & Guarding Funds",
      icon: ShieldCheck,
      description: "We assist in resolving conflicts or issues with providers and ensuring that participants do not misuse their funds or spend excessively.",
      bullets: [
        "Advocate for participants if provider disputes arise",
        "Monitor budget usage to avoid unexpected mid-plan shortfalls",
        "Enforce plan safety limits against unfair cost inflation",
        "Provide quick dispute resolution processes with full transparent advice"
      ]
    },
    {
      id: "review",
      title: "Preparing for NDIS Plan Reviews",
      icon: Users,
      description: "Support coordinators help participants prepare for official NDIS plan reviews by ensuring their plans are up-to-date and accurately reflect current needs.",
      bullets: [
        "Compile professional progress reports from medical/allied health providers",
        "Review client goals and outline where current funding falls short",
        "Assist in submitting formal reviews for changing life situations",
        "Advocate for the necessary funding levels in future plan periods"
      ]
    }
  ];

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    // Draft the email or WhatsApp automatically
    const mailtoBody = encodeURIComponent(`Hi Chander,\n\nI am setting up a consultation. My details are:\nName: ${formData.name}\nPhone: ${formData.phone}\nNDIS Number: ${formData.ndisNumber || 'Not provided'}\nNDIS Status: ${formData.planStatus}\nMessage: ${formData.message}\n\nThank you!`);
    window.location.href = `mailto:${businessEmail}?subject=NDIS Support Coordination Inquiry&body=${mailtoBody}`;
  };

  const handleReferralChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setReferralData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setReferralData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleReferralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReferralSubmitted(true);
    
    const goalsList = [];
    if (referralData.providersGoal) goalsList.push("Connecting with NDIS Providers");
    if (referralData.agreementsGoal) goalsList.push("Setting Up Service Agreements");
    if (referralData.skillsGoal) goalsList.push("Building Skills for Independence");
    if (referralData.conflictGoal) goalsList.push("Resolving Disputes & Monitoring Funds");
    if (referralData.reviewGoal) goalsList.push("Preparing for NDIS Plan Reviews");
    
    const mailtoBody = encodeURIComponent(
      `Hi Chander Mohan,\n\nI want to submit a formal NDIS referral. Details are below:\n\n` +
      `--- REFERRER DETAILS ---\n` +
      `Relationship to Participant: ${referralData.refRelation.toUpperCase()}\n` +
      `Referrer Name: ${referralData.refRelation === 'self' ? 'Self-referral' : referralData.refName}\n` +
      `Referrer Call Contact: ${referralData.refPhone || 'N/A'} | Email: ${referralData.refEmail || 'N/A'}\n` +
      `Referrer Organisation: ${referralData.refOrg || 'N/A'}\n\n` +
      `--- PARTICIPANT DETAILS ---\n` +
      `Participant Name: ${referralData.partName}\n` +
      `Participant DOB: ${referralData.partDOB || 'Not specified'}\n` +
      `NDIS Number: ${referralData.partNdisNum || 'Not provided'}\n` +
      `Current Plan Management: ${referralData.partManagement === 'plan' ? 'Plan-Managed' : 'Self-Managed'}\n` +
      `Phone/Contact details: ${referralData.partPhone || 'N/A'} | Email: ${referralData.partEmail || 'N/A'}\n` +
      `Primary Disability / Support Needs: ${referralData.partDisability || 'N/A'}\n\n` +
      `--- SUPPORT REQUESTS ---\n` +
      `Selected Coordination Focus Areas: ${goalsList.join(', ') || 'No specific areas selected'}\n` +
      `Specific Goals / Additional Comments: ${referralData.partGoals || 'N/A'}\n\n` +
      `Sincerely,`
    );
    
    window.location.href = `mailto:${businessEmail}?subject=New NDIS Support Referral - ${referralData.partName}&body=${mailtoBody}`;
  };

  // NDIS Interactive Step Plan helper texts
  const adviceMapping: Record<NDISGoalType, Record<NDISManagementType, { step: string; tip: string }>> = {
    providers: {
      plan: {
        step: "For Plan-Managed plans, you have extra flexibility to use both registered and non-registered providers. We will match you with highly qualified independent local experts.",
        tip: "Immediate Action: Have your Plan Manager's contact email ready so we can sync budgets seamlessly."
      },
      self: {
        step: "For Self-Managed plans, you have absolute flexibility of provider Choice. We will help you negotiate rates and ensure services align with your capacity goals.",
        tip: "Immediate Action: Ensure your bank account for NDIS reimbursement is fully active."
      }
    },
    agreements: {
      plan: {
        step: "Plan manager approvals are vital prior to service kickoff. We draft multi-provider agreements tailored for fast plan-manager processing.",
        tip: "Tip: Let your plan manager know about new service bookings immediately."
      },
      self: {
        step: "Self-agreement enables bespoke payment intervals. We help you establish highly professional mutual service SLA sheets to protect your rights.",
        tip: "Tip: Keep digital copies of all mutual emails as supporting documentation."
      }
    },
    skills: {
      plan: {
        step: "Learn how to match and approve provider invoices directly through online plan managers. We'll guide you through standard invoice templates.",
        tip: "Goal: Learn core terminology like 'Core Supports', 'Capital' and 'Capacity Building' this week."
      },
      self: {
        step: "We'll teach you basic budgeting tracking tools and safe invoice storage procedures so you feel fully confident during self-auditing.",
        tip: "Goal: Maintain an organized cloud folder with categorized monthly receipts."
      }
    },
    conflict: {
      plan: {
        step: "We can help pause plan-managed service funding bookings immediately in case of provider underperformance or unresolved friction.",
        tip: "Rule: Check if your agreement has a standard 14-day or 28-day exit clause."
      },
      self: {
        step: "With direct contracts, we coach you on asserting consumer rights under Australian Consumer Law, plus safe provider exit strategies.",
        tip: "Rule: Ensure you never pre-pay more than a month of ongoing therapy services."
      }
    },
    review: {
      plan: {
        step: "Your plan manager can provide a complete yearly budget breakdown. We audit this report to showcase gaps and push for appropriate adjustments.",
        tip: "Focus: Ensure there are no unspent Capacity Building funds that might signal over-funding."
      },
      self: {
        step: "Self-managed reviews require organized expense tracking. We verify your past year's spending alignment with your key life goals.",
        tip: "Focus: Prepare a 1-page summary of how self-management has improved your plan choices."
      }
    }
  };

  const currentAdvice = adviceMapping[activeTab][managementType];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* IMMEDlATE AVAILABILITY TOP BANNER */}
      <div className="bg-blue-900 text-white text-xs md:text-sm font-medium py-2.5 px-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
              Active Status: Open
            </span>
            <span>Perth NDIS Support Coordination — <strong>Better Services, Immediate Availability</strong></span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a href={`tel:${businessPhone}`} className="hover:underline flex items-center gap-1.5 font-semibold text-blue-100">
              <Phone size={13} />
              {formattedPhone}
            </a>
            <span className="hidden sm:inline opacity-40">|</span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300">
              <Clock size={13} /> Immediate Intake Open
            </span>
          </div>
        </div>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="bg-white border-b border-slate-200 py-4 px-4 sticky top-[38px] sm:top-[40px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#" className="flex flex-col">
            <span className="font-display font-extrabold text-blue-900 text-lg md:text-xl leading-tight tracking-tight uppercase">
              Chander Mohan
            </span>
            <span className="text-xs font-semibold text-slate-500 tracking-wider">
              NDIS Support Coordination Services
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-blue-900 transition-colors">Services</a>
            <a href="#interactive-planner" className="hover:text-blue-900 transition-colors">Interactive Guidance</a>
            <a href="#about" className="hover:text-blue-900 transition-colors">About</a>
            <a href="#why-choose-us" className="hover:text-blue-900 transition-colors">Why Choose Us</a>
            <a href="#location" className="hover:text-blue-900 transition-colors font-medium">Location</a>
          </nav>

          <div className="flex items-center gap-3">
            <a 
              href={`tel:${businessPhone}`} 
              id="cta-header-phone"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md shadow-blue-600/10 active:scale-95"
            >
              <Phone size={14} />
              <span className="hidden sm:inline">Call Now</span>
            </a>
            <a 
              href={`https://wa.me/${businessPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-header-whatsapp"
              className="border border-emerald-500 text-emerald-700 bg-emerald-50 hover:bg-emerald-100/80 text-xs md:text-sm font-bold py-2.5 px-4 rounded-lg flex items-center gap-2 transition-all active:scale-95"
            >
              <MessageSquare size={14} className="fill-emerald-500 text-emerald-50" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden py-20 lg:py-28 px-4 border-b border-white/5">
        {/* Subtle decorative glows & grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(59,130,246,0.18),transparent_80%)] pointer-events-none"></div>
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b16_1px,transparent_1px),linear-gradient(to_bottom,#1e293b16_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-25"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 self-start bg-blue-500/10 border border-blue-400/25 text-blue-300 font-semibold text-xs px-3.5 py-2 rounded-full uppercase tracking-wider backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Perth, Western Australia • Beckenham Area Active
            </div>
            
            <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-5xl leading-[1.12] tracking-tight text-white uppercase sm:normal-case">
              NDIS Support Coordination <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-300">
                Better Services, Immediate Availability
              </span>
            </h1>
            
            <p className="text-slate-300 text-sm md:text-base lg:text-lg max-w-2xl leading-relaxed">
              Struggling to make sense of your NDIS budget, find reliable therapists, or manage service agreements? <strong>Chander Mohan</strong> provides dedicated, professional Support Coordination directly in Perth to empower you and achieve your personal plans safely.
            </p>

            {/* Real Healthcare Hero Illustration - Captioned professionally & without Chander Mohan name */}
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)] max-w-xl relative h-48 hidden sm:block group">
              <img 
                src="/src/assets/images/perth_coordination_hero_1781931191705.jpg"
                alt="Compassionate Perth NDIS Support Coordination consultation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-5">
                <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider bg-slate-950/70 py-1.5 px-3 rounded border border-white/5 self-start backdrop-blur-md">
                  Professional NDIS Support Services
                </p>
                <p className="text-[10px] text-slate-300 mt-1">Direct home consults and independent matches across Western Australia.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href={`tel:${businessPhone}`}
                id="hero-cta-primary"
                className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5 active:scale-95 shadow-lg shadow-blue-500/20"
              >
                <Phone size={16} />
                Call +61 478 538 578
              </a>
              <a 
                href="#services"
                id="hero-cta-secondary"
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2 transition-all hover:border-white/20 active:scale-95"
              >
                View Services
                <ChevronRight size={16} />
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 mt-6">
              <div className="space-y-1">
                <p className="font-display font-bold text-xl md:text-2xl text-blue-400">100%</p>
                <p className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-wider">Independent</p>
                <p className="text-[9px] md:text-[10px] text-slate-500">Unbiased Care Matches</p>
              </div>
              <div className="space-y-1">
                <p className="font-display font-bold text-xl md:text-2xl text-blue-400">Immediate</p>
                <p className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-wider">No Waitlist</p>
                <p className="text-[9px] md:text-[10px] text-slate-500">Configuration <span className="hidden md:inline">in 24 Hours</span></p>
              </div>
              <div className="space-y-1">
                <p className="font-display font-bold text-xl md:text-2xl text-blue-400">Local WA</p>
                <p className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-wider">Perth Reach</p>
                <p className="text-[9px] md:text-[10px] text-slate-500">Beckenham & 50km Radius</p>
              </div>
            </div>
          </div>

          {/* Hero Interactive Intake Preview Card */}
          <div className="lg:col-span-5 bg-slate-950/60 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-xl shadow-2xl relative">
            <div className="absolute top-0 right-6 translate-y-[-50%] bg-emerald-500 text-slate-950 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
              No Wait List
            </div>
            
            <h3 className="font-display font-bold text-xl text-white mb-2">Request Immediate Intake</h3>
            <p className="text-xs text-slate-400 mb-6">Specify your current NDIS situation. We will contact you within 24 hours.</p>
            
            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-950/40 border border-emerald-800/50 p-6 rounded-xl text-center flex flex-col items-center gap-3"
              >
                <div className="bg-emerald-500 text-slate-950 p-3 rounded-full">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="font-bold text-emerald-300">Intake Request Initiated</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Your details have been pre-filled. We are launching your email client so you can send off the registration securely.
                </p>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-slate-400 hover:text-white underline transition"
                >
                  Edit Request Form
                </button>
              </motion.div>
            ) : (
               <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Your Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
                    placeholder="e.g. Sarah Smith"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Phone number *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleFormChange}
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
                      placeholder="e.g. +61 400 000 000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">NDIS Number (Optional)</label>
                    <input 
                      type="text" 
                      name="ndisNumber"
                      value={formData.ndisNumber}
                      onChange={handleFormChange}
                      className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner"
                      placeholder="e.g. 430999999"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">NDIS Plan Status</label>
                  <select 
                    name="planStatus"
                    value={formData.planStatus}
                    onChange={handleFormChange}
                    className="w-full bg-slate-900/70 border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    <option className="bg-slate-950">Plan Approved (Need Coordination)</option>
                    <option className="bg-slate-950">Approaching NDIS Plan Review</option>
                    <option className="bg-slate-950">Applying for NDIS First Time</option>
                    <option className="bg-slate-950">Currently in Dispute</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Additional details or Goals (Optional)</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={3}
                    className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 px-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner resize-none"
                    placeholder="Tell us what you hope to achieve with your funding..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer group shadow-lg shadow-blue-500/25 active:scale-[0.98] mt-2"
                >
                  <span>Request Intake & Call Back</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                <p className="text-[10px] text-center text-slate-500 leading-relaxed">
                  By submitting, you will trigger an email draft to <span className="text-slate-400 font-semibold">{businessEmail}</span>. No third party data logging is applied.
                </p>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* DETAILED NDIS SERVICES CONTAINER */}
      <section id="services" className="py-24 px-4 bg-gradient-to-b from-white to-slate-50/50 relative overflow-hidden">
        {/* Subtle dynamic background blobs representing design depth */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[50rem] h-[50rem] bg-blue-100/30 rounded-full blur-[130px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-100/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-100/60 border border-blue-200/50 px-4 py-1.5 rounded-full inline-block backdrop-blur-sm shadow-sm">
              Local Specialist Care
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 mt-5 leading-tight tracking-tight uppercase">
              Empowering NDIS Support Services
            </h2>
            <p className="text-slate-600 mt-4 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Support coordination is designed to empower participants to take charge of their own lives and to ensure that they receive the support they need to achieve their goals. Our key focus areas include:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={service.id}
                  className="bg-white border border-slate-200/80 rounded-2xl p-6 md:p-8 hover:border-blue-500/25 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)] hover:-translate-y-1.5 transition-all duration-350 flex flex-col justify-between group relative overflow-hidden shadow-sm"
                >
                  {/* Decorative faint card background gradient on hover */}
                  <div className="absolute -inset-y-0 -left-full w-full bg-gradient-to-r from-blue-50/20 via-transparent to-transparent group-hover:left-0 transition-all duration-700 pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 text-blue-600 p-3.5 rounded-xl inline-flex mb-6 group-hover:from-blue-600 group-hover:to-blue-500 group-hover:text-white group-hover:scale-110 shadow-sm transition-all duration-300">
                      <IconComponent size={24} />
                    </div>
                    <h3 className="font-display font-extrabold text-lg md:text-xl text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100/95 pt-5 mt-auto relative z-10">
                    <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3.5">What we accomplish together:</h4>
                    <ul className="space-y-3">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-650">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE CHANDER MOHAN & VALUES */}
      <section id="why-choose-us" className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-28 px-4 border-t border-b border-white/5 relative overflow-hidden">
        {/* Subtle backdrop glow */}
        <div className="absolute top-1/2 right-1/4 w-[35rem] h-[35rem] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-blue-400 font-extrabold text-xs uppercase tracking-widest bg-blue-950/80 border border-blue-900/60 px-3.5 py-1.5 rounded-full self-start">
              Core Principles
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white leading-tight tracking-tight uppercase">
              Better Services, Driven by Immediate Availability
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base">
              Unlike large agency corporations with bloated overheads and month-long waitlists, Chander Mohan provides responsive support coordination services. We prioritize participants with immediate needs who require structured plans and help establishing provider connections.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex gap-4 items-start group">
                <div className="bg-white/5 text-blue-400 p-3 rounded-xl shrink-0 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={20} className="text-emerald-400 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors">Immediate Setup of Service Agreements</h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-1">We move rapidly from first contact to creating reliable agreements with your chosen therapists and therapists, preventing delayed treatment kick-offs.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start group">
                <div className="bg-white/5 text-blue-400 p-3 rounded-xl shrink-0 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={20} className="text-emerald-400 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors">Advocating & Guarding Against Excess Spend</h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-1">We actively look over service allocations to prevent providers from misusing or spending NDIS funds excessively, ensuring your support lasts throughout your planning cycle.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start group">
                <div className="bg-white/5 text-blue-400 p-3 rounded-xl shrink-0 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={20} className="text-emerald-400 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors">Independence-First Philosophy</h4>
                  <p className="text-xs md:text-sm text-slate-400 mt-1">We assist in teaching you how NDIS budgets operate, empowering you to eventually feel confident navigating reviews and requests independently.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical/Branding Info Widget */}
          <div className="lg:col-span-6 bg-slate-950/40 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col justify-center relative overflow-hidden backdrop-blur-xl">
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="font-display font-extrabold text-2xl text-white mb-4 tracking-tight uppercase">
              Our Dedication to NDIS Support
            </h3>
            
            <div className="space-y-6">
              <blockquote className="border-l-4 border-blue-500 pl-4 py-1.5 italic text-slate-300 text-sm md:text-base leading-relaxed">
                &ldquo;These services are designed to empower participants to take charge of their own lives and to ensure that they receive the support they need to achieve their goals.&rdquo;
              </blockquote>
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2 mb-2">
                  <ShieldCheck size={16} className="text-blue-400 animate-pulse" />
                  Responsible Perth Governance
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  We check plan compliance diligently. If NDIS policies or state laws alter, your coordinator will advise you immediately on necessary adjustments to safeguard your goals.
                </p>
              </div>

              {/* Service Suburb Coverage Checklist */}
              <div className="pt-5 border-t border-white/15">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  WA Perth Suburbs Served Local:
                </h4>
                <p className="text-[11px] text-slate-400 mb-3.5 leading-relaxed">
                  We proudly serve participant homes within a <strong>40-50 km radius from Perth city center</strong>, including:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Beckenham</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Cannington</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Gosnells</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Kenwick</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Maddington</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Southern River</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Thornlie</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Armadale</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Harrisdale</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Belmont</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Victoria Park</span>
                  <span className="flex items-center gap-1.5 bg-white/5 rounded-lg p-2 border border-white/5 hover:border-blue-500/20 transition-all"><MapPin size={12} className="text-blue-400 shrink-0"/> Queens Park</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CLlENT-READY WORKSPACE: INTERACTIVE PLANNAVIGATOR */}
      <section id="interactive-planner" className="bg-gradient-to-b from-slate-50 to-slate-100/80 py-24 px-4 relative overflow-hidden">
        {/* Decorative depth blur */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-100/40 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        <div className="max-w-4xl mx-auto bg-white border border-slate-200/80 rounded-3xl shadow-[0_25px_60px_-15px_rgba(30,41,59,0.08)] overflow-hidden">
          
          <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 p-8 md:p-10 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-30"></div>
            <span className="bg-blue-500/10 border border-blue-400/20 text-blue-300 font-extrabold text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md">
              Self-Help Interactive Tool
            </span>
            <h2 className="font-display font-extrabold text-2xl md:text-4xl mt-4 tracking-tight uppercase leading-none">
              Interactive Guidance & Step Selector
            </h2>
            <p className="text-blue-200 text-xs md:text-sm mt-2 leading-relaxed max-w-xl">
              Explore custom actionable tips tailored to your specific plan management style and immediate NDIS challenges.
            </p>
          </div>

          <div className="p-6 md:p-10 space-y-8">
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 font-mono text-[10px] flex items-center justify-center font-bold">1</span>
                What is your primary challenge or goal right now?
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {servicesList.map((service) => {
                  const IconComponent = service.icon;
                  const isSelected = activeTab === service.id;
                  return (
                    <button
                      key={service.id}
                      onClick={() => setActiveTab(service.id as NDISGoalType)}
                      className={`flex flex-col items-center justify-between p-4 rounded-xl border text-center transition-all cursor-pointer group h-24 ${
                        isSelected 
                          ? "border-blue-600 bg-blue-50/50 text-blue-900 font-bold shadow-sm shadow-blue-500/5" 
                          : "border-slate-200/80 hover:border-slate-300 text-slate-600 hover:bg-slate-50/50"
                      }`}
                    >
                      <IconComponent size={20} className={`transition-transform duration-300 group-hover:scale-110 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                      <span className="text-[10px] md:text-[11px] font-semibold leading-tight block break-words tracking-tight mt-2">
                        {service.title.split("&")[0].split("And")[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 font-mono text-[10px] flex items-center justify-center font-bold">2</span>
                How is your NDIS plan currently managed?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "plan", title: "Plan-Managed (Most Popular)", desc: "Third-party plan provider manages and pays NDIS claims." },
                  { id: "self", title: "Self-Managed", desc: "You independently manage claims & direct contractor rates." }
                ].map((manage) => {
                  const isSelected = managementType === manage.id;
                  return (
                    <button
                      key={manage.id}
                      onClick={() => setManagementType(manage.id as NDISManagementType)}
                      className={`p-5 rounded-xl border text-left transition-all cursor-pointer group ${
                        isSelected
                          ? "border-blue-600 bg-blue-50/20 shadow-sm"
                          : "border-slate-200 hover:border-slate-300 bg-slate-50/20"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                          isSelected ? "border-blue-600 bg-blue-600 shadow-sm shadow-blue-500/20" : "border-slate-400 bg-white"
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white animate-scale"></div>}
                        </div>
                        <span className={`text-xs md:text-sm font-extrabold transition-colors ${isSelected ? "text-blue-900" : "text-slate-700"}`}>
                          {manage.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2 pl-7 leading-relaxed">{manage.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Generated results review panel */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={`${activeTab}-${managementType}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="bg-gradient-to-br from-slate-950 to-slate-900 text-slate-100 p-6 md:p-8 rounded-2xl border border-white/5 shadow-xl relative overflow-hidden"
              >
                {/* Subtle light leak shine */}
                <div className="absolute top-0 left-1/4 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex items-center gap-2.5 mb-4 text-sky-400 relative z-10">
                  <span className="p-1 rounded bg-sky-500/10 border border-sky-400/20">
                    <ShieldCheck size={16} />
                  </span>
                  <span className="text-[10px] uppercase font-extrabold tracking-widest">Guidance Recommendation</span>
                </div>
                
                <h3 className="font-display font-extrabold text-base md:text-xl text-white mb-3 relative z-10 leading-tight">
                  Action Advice: {servicesList.find(s => s.id === activeTab)?.title}
                </h3>
                
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-6 relative z-10">
                  {currentAdvice.step}
                </p>

                <div className="bg-slate-950/80 p-4 rounded-xl border border-white/5 mb-6 flex items-start gap-3 relative z-10">
                  <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-400">Quick Tip for Success</h5>
                    <p className="text-[11px] md:text-xs text-sky-200 leading-relaxed mt-0.5">
                      {currentAdvice.tip}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-950/60 p-5 border-t border-white/5 rounded-b-xl relative z-10 -mx-6 md:-mx-8 -mb-6 md:-mb-8 mt-4">
                  <p className="text-xs text-slate-400 text-center sm:text-left mb-2 sm:mb-0">
                    Need further help or 1-on-1 assistance with these files?
                  </p>
                  <a 
                    href={`https://wa.me/${businessPhone}?text=${encodeURIComponent(
                      `Hi Chander, I would like assistance with ${servicesList.find(s => s.id === activeTab)?.title}. My plan is ${managementType === 'plan' ? 'Plan-Managed' : 'Self-Managed'}. Are you currently available?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-5 rounded-xl flex items-center gap-2 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-emerald-600/10 active:scale-[0.98]"
                  >
                    <MessageSquare size={14} className="fill-emerald-600 text-emerald-50" />
                    Consult Chander on WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* NDIS REFERRAL & INTAKE PORTAL */}
      <section id="referral-portal" className="py-20 px-4 bg-slate-950 text-white border-t border-b border-slate-900 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 font-extrabold text-xs uppercase tracking-widest bg-blue-950/55 border border-blue-800/40 px-3 py-1.5 rounded-full">
              Professional & Self-Referral Portal
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white mt-4 uppercase">
              Submit an NDIS Referral
            </h2>
            <p className="text-slate-300 mt-3 text-sm md:text-base leading-relaxed">
              Are you a participant, carer, GP, OT, therapist, support worker, or LAC making a referral? Complete our detailed registration below. We review all details and contact you within 24 business hours as part of our immediate availability commitment.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Referral Info / Image column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 p-6 md:p-8 rounded-2xl">
                <h3 className="font-display font-extrabold text-lg text-white mb-4 uppercase tracking-wide">
                  Quick Eligibility Criteria
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-slate-350">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong>NDIS Management:</strong> Eligible for participants with Plan-Managed or Self-Managed plans. We do not support Agency (NDIA) Managed plans.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-355">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong>Perth Service Reach:</strong> Face-to-face services accessible within a 40-50 km radius from Perth city center, including Beckenham and surrounds.
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-355">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong>No Waiting Lists:</strong> Immediate support configuration and therapist sourcing. Prompt setup.
                    </div>
                  </li>
                </ul>
              </div>

              {/* High-Quality Real Image replacing placeholder illustration */}
              <div className="overflow-hidden rounded-2xl border border-slate-800 shadow-xl group">
                <img 
                  src="/src/assets/images/coordination_discussion_1781931207854.jpg" 
                  alt="NDIS Budgeting and Support Coordination Discussion in Perth" 
                  referrerPolicy="no-referrer"
                  className="w-full h-56 object-cover object-center group-hover:scale-105 transition duration-500"
                />
                <div className="bg-slate-900/60 p-4 border-t border-slate-800/60 text-center">
                  <p className="text-xs text-slate-400 italic">
                    We review NDIS parameters meticulously to safeguard funds and source the correct practitioners.
                  </p>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-8 bg-white border border-slate-200 text-slate-900 rounded-2xl p-6 md:p-8 lg:p-10 shadow-2xl relative">
              {referralSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-4 space-y-6"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-2xl text-slate-900 uppercase">Referral Form Pre-filled!</h3>
                    <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
                      Thank you for submitting registration details for <strong>{referralData.partName}</strong>. To securely transmit these sensitive NDIS details, click the button below to draft a pre-filled and structured secure email via your default mail app.
                    </p>
                  </div>
                  <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                    <button 
                      onClick={handleReferralSubmit}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 px-8 rounded-xl shadow-md transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Mail size={16} />
                      Send SECURE NDIS Email Now
                    </button>
                    <button 
                      onClick={() => setReferralSubmitted(false)}
                      className="border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-sm py-3 px-6 rounded-xl transition"
                    >
                      Modify Details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setReferralSubmitted(true); }} className="space-y-6">
                  
                  {/* Step 1: Referrer details */}
                  <div className="border-b border-slate-100 pb-6 space-y-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                      Step 1: Referrer Information
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Relationship to Participant</label>
                        <select 
                          name="refRelation"
                          value={referralData.refRelation}
                          onChange={handleReferralChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
                        >
                          <option value="self">Self-Referral (The Participant)</option>
                          <option value="family">Parent, Carer, or Guardian</option>
                          <option value="support_worker">Support Worker</option>
                          <option value="coordinator">Other Support Coordinator</option>
                          <option value="gp_therapist">GP, Psychologist, or Allied Health Therapist</option>
                          <option value="lac">Local Area Coordinator (LAC)</option>
                        </select>
                      </div>
                      
                      {referralData.refRelation !== "self" ? (
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Referrer Full Name</label>
                          <input 
                            type="text" 
                            name="refName"
                            required
                            value={referralData.refName}
                            onChange={handleReferralChange}
                            placeholder="e.g. Sarah Connor"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center text-xs text-slate-500 italic pt-6 pl-2">
                          Referrer details will automatically be configured as Self-Referral. Let's gather your NDIS details.
                        </div>
                      )}
                    </div>

                    {referralData.refRelation !== "self" && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Organization Agency Name</label>
                          <input 
                            type="text" 
                            name="refOrg"
                            value={referralData.refOrg}
                            onChange={handleReferralChange}
                            placeholder="e.g. Therapy WA (Optional)"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Referrer Phone</label>
                          <input 
                            type="tel" 
                            name="refPhone"
                            required
                            value={referralData.refPhone}
                            onChange={handleReferralChange}
                            placeholder="e.g. 0400 000 000"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Referrer Email Address</label>
                          <input 
                            type="email" 
                            name="refEmail"
                            required
                            value={referralData.refEmail}
                            onChange={handleReferralChange}
                            placeholder="e.g. referrer@gmail.com"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Step 2: Participant details */}
                  <div className="border-b border-slate-100 pb-6 space-y-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                      Step 2: Participant Information (NDIS Details)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Participant Full Name</label>
                        <input 
                          type="text" 
                          name="partName"
                          required
                          value={referralData.partName}
                          onChange={handleReferralChange}
                          placeholder="e.g. John Doe"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Date of Birth</label>
                        <input 
                          type="date" 
                          name="partDOB"
                          required
                          value={referralData.partDOB}
                          onChange={handleReferralChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-blue-500 cursor-pointer text-slate-800"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">NDIS Number</label>
                        <input 
                          type="text" 
                          name="partNdisNum"
                          required
                          value={referralData.partNdisNum}
                          onChange={handleReferralChange}
                          placeholder="e.g. 430919283"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Contact Phone</label>
                        <input 
                          type="tel" 
                          name="partPhone"
                          required
                          value={referralData.partPhone}
                          onChange={handleReferralChange}
                          placeholder="e.g. 0400 111 222"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Contact Email</label>
                        <input 
                          type="email" 
                          name="partEmail"
                          required
                          value={referralData.partEmail}
                          onChange={handleReferralChange}
                          placeholder="e.g. participant@gmail.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">NDIS Plan Management</label>
                        <select 
                          name="partManagement"
                          value={referralData.partManagement}
                          onChange={handleReferralChange}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
                        >
                          <option value="plan">Plan-Managed (Compatible)</option>
                          <option value="self">Self-Managed (Compatible)</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Primary Disability / Diagnosis</label>
                        <input 
                          type="text" 
                          name="partDisability"
                          required
                          value={referralData.partDisability}
                          onChange={handleReferralChange}
                          placeholder="e.g. Intellectual Disability, Autism Spectrum Disorder, Psychosocial Needs"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Required Coordination Supports */}
                  <div className="space-y-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                      Step 3: Support Requirements & Goals
                    </span>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">Core NDIS Goals Required (Select all that apply)</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs transition">
                          <input 
                            type="checkbox" 
                            name="providersGoal"
                            checked={referralData.providersGoal}
                            onChange={handleReferralChange}
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">Support Connections</span>
                            <span className="text-[10px] text-slate-400">Finding suited therapists & local Perth providers.</span>
                          </div>
                        </label>
                        
                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs transition">
                          <input 
                            type="checkbox" 
                            name="agreementsGoal"
                            checked={referralData.agreementsGoal}
                            onChange={handleReferralChange}
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">Service Agreements</span>
                            <span className="text-[10px] text-slate-400">Formulating standard compliant contracts & bookings.</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs transition">
                          <input 
                            type="checkbox" 
                            name="skillsGoal"
                            checked={referralData.skillsGoal}
                            onChange={handleReferralChange}
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">Skills & Independence</span>
                            <span className="text-[10px] text-slate-400">Teaching invoicing & direct fund tracking methods.</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs transition">
                          <input 
                            type="checkbox" 
                            name="conflictGoal"
                            checked={referralData.conflictGoal}
                            onChange={handleReferralChange}
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">Fund Oversight</span>
                            <span className="text-[10px] text-slate-400">Guarding against budget overspending / disputes.</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs transition sm:col-span-2">
                          <input 
                            type="checkbox" 
                            name="reviewGoal"
                            checked={referralData.reviewGoal}
                            onChange={handleReferralChange}
                            className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold block text-slate-800">Plan Review Support</span>
                            <span className="text-[10px] text-slate-400">Diligently compiling progress reviews and supporting therapy testimonials.</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase">Key Goals or Additional Crucial Needs</label>
                      <textarea 
                        name="partGoals"
                        rows={3}
                        value={referralData.partGoals}
                        onChange={handleReferralChange}
                        placeholder="Detail specific service demands, preferred contact times, urgency, or any upcoming plan review dates."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3.5 text-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div className="flex items-start gap-2.5 pt-2">
                      <input 
                        type="checkbox" 
                        id="consentCheck" 
                        required 
                        className="mt-1 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                      <label htmlFor="consentCheck" className="text-xs text-slate-550 leading-relaxed cursor-pointer select-none">
                        I confirm that the participant (or their legal guardian) is aware of and consents to this formal support coordination referral.
                      </label>
                    </div>

                    <div className="pt-2">
                      <button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-500/10 transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FileText size={16} />
                        Next: Securely draft NDIS referral email
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE SUPPORT & PERTH INCLUSION GALLERY */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-100/60 border border-blue-200/50 px-4 py-1.5 rounded-full inline-block">
              Photo Engagement Gallery
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 mt-4 leading-tight tracking-tight uppercase">
              Our Coordination Practice in Perth
            </h2>
            <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
              Real high-quality representation of our proactive community involvement and administrative diligence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Gallery Image 1 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="h-56 relative overflow-hidden bg-slate-150">
                <img 
                  src="/src/assets/images/perth_coordination_hero_1781931191705.jpg" 
                  alt="NDIS Support coordinator discussing services with participant and family" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-extrabold text-slate-900 text-base md:text-lg mb-2 group-hover:text-blue-600 transition-colors">Empathetic Plan Alignment</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    Collaborating with participants and key family carers directly inside Perth residential suburbs to structure choice.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-blue-600 font-bold tracking-tight">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active Consultations Map-wide
                </div>
              </div>
            </div>

            {/* Gallery Image 2 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="h-56 relative overflow-hidden bg-slate-150">
                <img 
                  src="/src/assets/images/coordination_discussion_1781931207854.jpg" 
                  alt="Close up of hands analyzing budget plans on corporate desk" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-extrabold text-slate-900 text-base md:text-lg mb-2 group-hover:text-blue-600 transition-colors">Meticulous Budget Safeguards</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    Rigorous tracking of therapy costs, preventing unexpected plan deficits, and ensuring mutual compliance with NDIS standards.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-blue-600 font-bold tracking-tight">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Financial Plan Protection
                </div>
              </div>
            </div>

            {/* Gallery Image 3 */}
            <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="h-56 relative overflow-hidden bg-slate-150">
                <img 
                  src="/src/assets/images/perth_community_sunny_1781931222468.jpg" 
                  alt="Sunny Perth community park accessibility" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-extrabold text-slate-900 text-base md:text-lg mb-2 group-hover:text-blue-600 transition-colors">Full Community Inclusion</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    Connecting participants with local community social groupings, accessible green networks, and independent outdoor pathways.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-blue-600 font-bold tracking-tight">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  40km - 50km Local WA Radius
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HIGHEST-QUALITY PARTICIPANT & CARER TESTIMONIALS */}
      <section className="py-24 px-4 bg-gradient-to-b from-slate-50 to-slate-100 border-b border-slate-200/80 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-150/10 rounded-full blur-[110px] pointer-events-none -z-10"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-100/60 border border-blue-200/50 px-4 py-1.5 rounded-full inline-block">
              Participant & Carer feedback
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 mt-4 leading-tight tracking-tight uppercase">
              What Our Perth Clients Say
            </h2>
            <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
              Real stories from plan-managed and self-managed participants who have regained control and set clear goals with our independent coordination.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Testimonial 1 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic group-hover:text-slate-900 transition-colors">
                  "Chander was a lifesaver when my son's NDIS plan got approved. He immediately found amazing local occupational therapists right here in Beckenham without any queue or delay."
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-100 to-indigo-100 text-blue-800 font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  LS
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-xs md:text-sm">Lynette S.</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Parent & Carer • Beckenham, WA</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic group-hover:text-slate-900 transition-colors">
                  "I was stressed about my depleting Capacity Building budget. Chander sat down with me, audited every invoice, and solved an ongoing dispute with our former support provider."
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-100 to-blue-100 text-emerald-800 font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  KP
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-xs md:text-sm">Kiran P.</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Plan-Managed • Harrisdale, WA</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic group-hover:text-slate-900 transition-colors">
                  "As an occupational therapist, I refer patients to Chander because he operates with zero wait times. Within 24 hours of referral submission, the participant has a custom plan formulated."
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-100 to-sky-100 text-indigo-800 font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  MO
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-xs md:text-sm">Michael O.</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Allied Therapist • Victoria Park, WA</p>
                </div>
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1 text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-slate-700 text-xs md:text-sm leading-relaxed italic group-hover:text-slate-900 transition-colors">
                  "Managing my self-managed scheme independently seemed impossible until Chander coached me on service agreements and fund tracking. Highly recommend his independent approach!"
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-100 to-pink-100 text-purple-800 font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  DK
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-xs md:text-sm">Devorah K.</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Self-Managed • Gosnells, WA</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* REASSURANCE SECTION INSTEAD OF TESTIMONIALS */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-slate-50 border-t border-b border-slate-200/60 relative overflow-hidden">
        {/* Decorative compliance subtle glow */}
        <div className="absolute top-1/4 right-1/4 w-[40rem] h-[40rem] bg-indigo-50/20 rounded-full blur-[130px] pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-100/60 border border-blue-200/50 px-4 py-1.5 rounded-full inline-block">
              Official Regulatory Compliance
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 mt-4 leading-tight tracking-tight uppercase">
              Commitments & NDIS Code Compliance
            </h2>
            <p className="text-slate-600 mt-3 text-sm md:text-base leading-relaxed">
              We practice safe, ethical support coordination, fully aligned with the NDIS Quality and Safeguards Commission guidelines.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-12">
            
            {/* Left side: Compliance and Code of Conduct details */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(30,41,59,0.04)] relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200/30 text-blue-800 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md tracking-wider">
                    <ShieldCheck size={12} className="text-blue-600 shrink-0" />
                    Unregistered NDIS Provider
                  </div>
                  <h3 className="font-display font-extrabold text-slate-900 text-lg md:text-2xl tracking-tight mt-2">
                    Declaration of Compliance Status
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 uppercase font-extrabold tracking-wider">
                    PROVIDER REGISTER NO. 4050174610
                  </p>
                </div>
                
                <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-3 text-center sm:text-right shrink-0">
                  <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider font-sans">Eligible Schemes</span>
                  <span className="text-xs font-extrabold text-slate-800 block mt-0.5">Plan-Managed</span>
                  <span className="text-xs font-extrabold text-slate-800 block">Self-Managed</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  As an independent, unregistered provider, <strong>Support Coordination Services (Chander Mohan)</strong> operates transparently inside WA. Under NDIS Quality and Safeguards Commission rules, we work directly with self-managed and plan-managed participants, avoiding agency-restricted queue delays to deliver rapid, personalized outcomes.
                </p>
                
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-blue-600" />
                    Strict Adherence to NDIS Code of Conduct Rules
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2.5 text-[11px] text-slate-500 font-medium">
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Respect freedom of rights, personal choice, and self-determination</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Respect and safeguard participant privacy & dignity</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Deliver supports competently & safely with expert skill</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Act with total honesty, integrity & transparency</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Zero tolerance for violence, abuse, neglect, or harm</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-blue-550 shrink-0 select-none font-bold">•</span>
                      <span>Proactively raise safety concerns and manage risks</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-105 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <p className="text-slate-400 font-medium leading-relaxed max-w-sm text-[11px]">
                    Have feedback or want to raise a concern under the NDIS code? You can contact the NDIS Quality and Safeguards Commission directly.
                  </p>
                  <a 
                    href="https://www.ndiscommission.gov.au/about/complaints"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-50 border border-slate-200 hover:border-blue-500/20 hover:bg-blue-50/30 text-blue-800 text-[11px] font-extrabold uppercase px-3 py-2 rounded-lg flex items-center gap-1 shrink-0 transition-all font-sans"
                  >
                    <span>NDIS Complaints</span>
                    <ExternalLink size={12} strokeWidth={2.5} />
                  </a>
                </div>
              </div>

            </div>

            {/* Right side: High Priority Commitments (the Grid of 3 Cards) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="bg-slate-50/60 p-6 md:p-7 rounded-2xl border border-slate-150 hover:border-blue-500/25 hover:bg-white hover:shadow-xl transition-all duration-350 flex flex-col justify-between group h-fit">
                <div>
                  <span className="text-emerald-500 font-display font-extrabold text-xl bg-emerald-50 w-8 h-8 rounded-lg flex items-center justify-center">#1</span>
                  <h4 className="font-display font-extrabold text-slate-900 mt-4 mb-1 text-base group-hover:text-blue-600 transition-colors">Transparent Budgeting Support</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-1">No double-booking or obscure billing. Every transaction booked on your behalf receives comprehensive documentation oversight.</p>
                </div>
              </div>

              <div className="bg-slate-50/60 p-6 md:p-7 rounded-2xl border border-slate-150 hover:border-blue-500/25 hover:bg-white hover:shadow-xl transition-all duration-350 flex flex-col justify-between group h-fit">
                <div>
                  <span className="text-sky-500 font-display font-extrabold text-xl bg-sky-50 w-8 h-8 rounded-lg flex items-center justify-center">#2</span>
                  <h4 className="font-display font-extrabold text-slate-900 mt-4 mb-1 text-base group-hover:text-blue-600 transition-colors">Zero Locked Support Contracts</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-1">We provide absolute flexibility. If you are not satisfied with our support coordination direction, exit safely with standard notice.</p>
                </div>
              </div>

              <div className="bg-slate-50/60 p-6 md:p-7 rounded-2xl border border-slate-150 hover:border-blue-500/25 hover:bg-white hover:shadow-xl transition-all duration-350 flex flex-col justify-between group h-fit">
                <div>
                  <span className="text-blue-500 font-display font-extrabold text-xl bg-blue-50 w-8 h-8 rounded-lg flex items-center justify-center">#3</span>
                  <h4 className="font-display font-extrabold text-slate-900 mt-4 mb-1 text-base group-hover:text-blue-600 transition-colors">Immediate Perth-wide Mobility</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-1">We reside right near Beckenham and support you either in-person or via telehealth. Responsive face-to-face assistance is a call away.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ABOUT THE BUSINESS SECTION */}
      <section id="about" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-full">
              Provider Overview
            </span>
            <h3 className="font-display font-extrabold text-2xl text-slate-950 mt-3 mb-4 uppercase">
              Support Coordination Services
            </h3>
            
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Led by dedicated coordinator <strong>Chander Mohan</strong>, our services focus entirely on matching NDIS plan parameters with life goals. Support coordinators help participants build the skills to manage their plans more independently over time, preventing common over-spend risks or misalignments.
            </p>
            
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Empowerment is at the core of what we do. We align closely with participants, families, and primary care groups across Beckenham and Perth suburbs. We support participants in preparing for review appointments diligently.
            </p>

            <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100">
              <h4 className="font-bold text-blue-900 text-xs uppercase tracking-wider mb-2">Our Perth Promise:</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                "These services are designed to empower participants to take charge of their own lives and to ensure that they receive the support they need to achieve their goals."
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />
                Understand Your Plan Fully
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                Our first session reviews your exact funded lines. Many NDIS participants don’t realize they can apply underspent categories to core therapies. We identify these opportunities.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />
                Establish Clear service agreements
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                By setting proper structures and contracts, you prevent disputes and have reliable safety guards if therapies or appointments get rescheduled, late, or cancelled.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={18} />
                Resolve Provider conflicts smoothly
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">
                If conflicts block progress, we step in to advocate, rearrange allocations, or transition to a better local provider structure without disrupting daily life support.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* LOCATION & SERVICE AREA SECTION */}
      <section id="location" className="py-20 px-4 bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-full">
                Visit or Contact Us
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-950 uppercase">
                Perth Support Office
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                We coordinate NDIS resources across the entire region. While our primary coordination workspace is in <strong>Beckenham (6107), WA</strong>, we actively conduct direct, face-to-face home alignments for participants and their parents/carers. 
              </p>
              <p className="text-slate-600 leading-relaxed text-xs md:text-sm">
                <strong>Every suburb within a 40-50 km radius from Perth City center is fully serviceable</strong>. This extensive coverage ensures responsive support is always reachable in:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Beckenham (6107)
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Cannington
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Kenwick
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Gosnells
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Maddington
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Thornlie
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Victoria Park
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Belmont
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Morley
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Midland
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Fremantle
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Armadale
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Joondalup
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Rockingham
                </div>
                <div className="flex items-center gap-1.5 text-blue-600 font-extrabold col-span-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> + All WA suburbs within 50km
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="text-blue-600 mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Full Address</h4>
                    <p className="text-xs md:text-sm text-slate-600 mt-0.5">{businessAddress}</p>
                    <div className="flex gap-2.5 mt-2">
                      <button 
                        onClick={copyAddressToClipboard}
                        className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 cursor-pointer transition-all active:scale-95 bg-white border border-slate-200 px-2.5 py-1 rounded"
                      >
                        {copied ? (
                          <>
                            <Check size={12} className="text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                      <a 
                        href={mapQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 border border-slate-200 bg-white px-2.5 py-1 rounded"
                      >
                        <ExternalLink size={12} />
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 flex items-start gap-3.5">
                  <Clock className="text-blue-600 mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Operation Hours</h4>
                    <p className="text-xs text-slate-600 mt-0.5">Flexible Scheduling to accommodate family support needs.</p>
                    <p className="text-xs font-bold text-emerald-600 mt-1 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Intake status: Open for immediate connection
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Embedded Map card illustration / Directions Widget */}
            <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-slate-800 shadow-xl min-h-[350px]">
              <div>
                <span className="text-blue-400 text-xs font-extrabold uppercase tracking-wide">
                  Perth WA Navigation Link
                </span>
                
                <h3 className="font-display font-extrabold text-xl text-white mt-1.5 mb-2 uppercase">
                  1550 Albany Highway
                </h3>
                
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Located in Beckenham (6107), we are easily accessible via Albany Hwy, making client meetings simple. We also offer full in-home consultations in surrounding suburbs.
                </p>

                {/* Simulated Map visual layout */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 mb-6 relative overflow-hidden flex flex-col justify-center items-center text-center">
                  <div className="absolute inset-0 bg-radial-gradient from-blue-900/10 to-transparent"></div>
                  <MapPin size={34} className="text-blue-500 animate-bounce mb-2" />
                  <p className="text-xs font-bold text-slate-300">Google Maps Locator Action</p>
                  <p className="text-[10px] text-slate-500 max-w-xs mt-1">
                    Click the direction button below to search in 1-click on your smartphone.
                  </p>
                </div>
              </div>

              <a 
                href={mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="cta-location-directions"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors inline-block text-center shadow-lg shadow-blue-600/10 cursor-pointer text-sm"
              >
                <span>Navigate & Check Coordinates</span>
                <ExternalLink size={15} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-slate-50 border-t border-slate-200/60 relative overflow-hidden">
        {/* Subtle decorative background blur for FAQ */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-50 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-100/60 border border-blue-200/50 px-4 py-1.5 rounded-full inline-block mb-3">
              FAQ Onboard Help
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 uppercase leading-none mt-2">
              Frequently Asked Questions
            </h2>
            <p className="text-xs md:text-sm text-slate-500 mt-3 leading-relaxed max-w-xl mx-auto">
              Clear, transparent answers regarding independent NDIS Support Coordination in Western Australia.
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                q: "What is the cost of NDIS Support Coordination?",
                a: "If you have Support Coordination approved on your NDIS plan (under the Capacity Building budget line), the fees are paid directly out of your plan funding. There is no out-of-pocket cost to you as a participant."
              },
              {
                q: "Does Chander Mohan have immediate availability?",
                a: "Yes! A key tagline of our business is 'Better Services, Immediate Availability'. This means you jump the typical agency queues and receive immediate support setups."
              },
              {
                q: "Can you coordinate Agency-Managed (NDIA) plans?",
                a: "No, we specialize exclusively in Plan-Managed and Self-Managed NDIS plans. This allows us to provide responsive, fully independent support and connect you to both registered and independent/unregistered providers. We do not work with Agency-Managed plans."
              },
              {
                q: "Can you assist with the Plan Review process?",
                a: "Absolutely. We specialize in compiling progress reviews, therapeutic reports, and budget usage projections to help the NDIA clearly understand your future funding requirements."
              }
            ].map((faq, fIdx) => (
              <div key={fIdx} className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 hover:shadow-[0_15px_35px_rgba(30,41,59,0.04)] hover:border-slate-300 transition-all duration-300">
                <h4 className="font-display font-extrabold text-sm md:text-base text-slate-900 flex items-start gap-3">
                  <HelpCircle size={18} className="text-blue-650 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs md:text-sm text-slate-600 mt-3 pl-7.5 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION DIRECT DIALS FOOTER */}
      <section className="py-24 bg-gradient-to-br from-blue-950 via-slate-900 to-blue-950 text-white text-center px-4 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(37,99,235,0.12),transparent_100%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-30"></div>
        
        <div className="max-w-3xl mx-auto relative z-10 space-y-8">
          <span className="text-sky-300 font-extrabold text-xs uppercase tracking-widest bg-blue-950/85 border border-blue-900/50 px-4 py-2 rounded-full inline-block backdrop-blur-sm">
            Ready to get started?
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white uppercase tracking-tight leading-tight max-w-xl mx-auto">
            Unlock the Full Power Of Your NDIS Plan Today
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Get responsive support alignment with immediate availability. Connect with coordinator Chander Mohan in Beckenham for a transparent onboarding call.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-md mx-auto pt-4">
            <a 
              href={`tel:${businessPhone}`}
              id="cta-bottom-phone"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-600/10 active:scale-[0.98] cursor-pointer text-sm"
            >
              <Phone size={16} />
              <span>Call +61 478 538 578</span>
            </a>
            <a 
              href={`https://wa.me/${businessPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-bottom-whatsapp"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-emerald-600/10 active:scale-[0.98] cursor-pointer text-sm"
            >
              <MessageSquare size={16} className="fill-emerald-600 text-emerald-50" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-center items-center gap-5 text-xs text-slate-450">
            <span className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
              <Mail size={14} className="text-blue-405" /> 
              <a href={`mailto:${businessEmail}`} className="hover:underline text-slate-300 font-medium">{businessEmail}</a>
            </span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="flex items-center gap-2 bg-white/5 border border-white/5 px-3 py-1.5 rounded-lg">
              <MapPin size={14} className="text-blue-405" />
              <span className="text-slate-300 font-medium">{businessAddress}</span>
            </span>
          </div>
        </div>
      </section>

      {/* BUSINESS FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-4 border-t border-slate-900 text-xs md:text-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="text-center md:text-left space-y-2">
            <p className="font-display font-extrabold text-blue-400 uppercase text-sm leading-tight tracking-widest">
              Support Coordination Services - Chander Mohan
            </p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-md leading-relaxed">
              Providing specialist alignment and coordination options for NDIS participants throughout Western Australia.
              This service is operated by Chander Mohan as an independent, Unregistered NDIS Provider (Unregistered Provider No. 4050174610) delivering specialized support coordination for plan-managed and self-managed participants in strict accordance with the NDIS Code of Conduct.
            </p>
            <p className="text-[10px] text-slate-600 pt-1">
              © {new Date().getFullYear()} Support Coordination Services. All Rights reserved. Designed to NDIS Quality and Safeguards Commission standards.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2.5 text-[11px] text-slate-500">
            <p className="font-semibold text-slate-400">NDIS Partner Liaison Services | Beckenham, Perth WA</p>
            <p>
              Direct contact: <a href={`tel:${businessPhone}`} className="text-slate-400 hover:underline">{formattedPhone}</a> | <a href={`mailto:${businessEmail}`} className="text-slate-450 hover:underline">{businessEmail}</a>
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
