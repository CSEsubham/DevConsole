// app/Pages/LandingPage.jsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import { 
  GitCommit, Zap, CheckCircle, Github, Layout, Server, 
  ChevronRight, ChevronLeft, ArrowRight, BookOpen, Play, 
  Activity, Globe, Code, Shield, Lock, Youtube 
} from "lucide-react";
import Spline from '@splinetool/react-spline';
import styles from "./LandingPage.module.css";

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function LandingPage({ onStart, theme, toggleTheme }) {
  const isDark = theme === "dark";
  const containerRef = useRef(null);

  // --- 1. THE SCROLL FUNCTION ---
  const scrollToDemo = () => {
    const demoSection = document.getElementById("demo-section");
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className={`h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth transition-colors duration-500
      ${isDark ? "bg-black text-white" : "bg-gray-100 text-black"}`}
    >
      <Navbar theme={theme} toggleTheme={toggleTheme} onLogin={onStart} />

      {/* SECTION 1: HERO (Restored to Original Left/Right Layout) */}
      <HeroSection theme={theme} isDark={isDark} onStart={onStart} onDemoClick={scrollToDemo}/>

      {/* SECTION 2: FEATURES (Expanded to 6 Cards) */}
      <FeaturesSection id="features" theme={theme} isDark={isDark} />

      {/* SECTION 3: DOCS (Book Page Animation) */}
      <DocsSection id="docs" theme={theme} isDark={isDark} />

      {/* SECTION 4: DEMO VIDEO (NEW) */}
      <DemoSection id="demo-section" theme={theme} isDark={isDark} />

      {/* SECTION 5: FOOTER */}
      <FooterSection theme={theme} isDark={isDark} />
    </div>
  );
}

// ==========================================
// 1. HERO SECTION (RESTORED LAYOUT + TICKER)
// ==========================================
function HeroSection({ theme, isDark, onStart, onDemoClick }) {
  return (
    <section className="h-screen snap-start relative flex flex-col justify-center overflow-hidden pt-16">
      
      {/* Background Vortex (Subtle) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
         <motion.div animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: "linear" }}>
            <svg viewBox="0 0 300 300" className="w-[800px] h-[800px]">
              <path id="circlePath" d="M 150, 150 m -120, 0 a 120,120 0 0,1 240,0 a 120,120 0 0,1 -240,0 " fill="none" />
              <text fill={isDark ? "white" : "black"}>
                <textPath href="#circlePath" className="text-[28px] font-bold tracking-widest uppercase">
                  AUTOMATE JIRA • FORGE • NEXTJS • AUTOMATE JIRA • FORGE • NEXTJS • 
                </textPath>
              </text>
            </svg>
         </motion.div>
      </div>

      <main className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-6 z-10 h-full pb-20">
        
        {/* LEFT SIDE: TEXT CONTENT */}
        <motion.div 
          initial="hidden" animate="visible" variants={fadeInUp}
          className="flex-1 space-y-8 mt-10 md:mt-0 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/50 bg-blue-900/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">Built on Atlassian Forge</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
            SPRINTS ON <br />
            <span className={styles.gradientText}>AUTOPILOT</span>
          </h1>
          
          <p className={`text-lg md:text-xl max-w-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Stop manually dragging Jira tickets. Just <code className="bg-green-500/20 text-green-500 px-2 py-1 rounded font-mono">git push</code> and let our bot handle the rest.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 pt-4 justify-center md:justify-start">
            <button onClick={onStart} className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-purple-500 hover:text-white transition shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center gap-2 justify-center">
              Start Automating <ArrowRight size={18} />
            </button>
            {/* THIS BUTTON NOW TRIGGERS THE SCROLL */}
            <button 
                onClick={onDemoClick}
                className={`px-8 py-4 rounded-full border font-medium transition ${isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'}`}
            >
              View Demo
            </button>
          </div>
        </motion.div>

        {/* RIGHT SIDE: 3D MODEL & BOARD */}
        <div className="flex-1 h-full w-full relative flex items-center justify-center">
           {/* Orbiting Icons */}
           <OrbitingIcon icon={<Github size={28}/>} radius={180} duration={30} angle={0} theme={theme} />
           <OrbitingIcon icon={<Layout size={28}/>} radius={180} duration={30} angle={120} theme={theme} />
           <OrbitingIcon icon={<Server size={28}/>} radius={180} duration={30} angle={240} theme={theme} />
           
           <div className="relative z-10 w-full h-[500px] md:h-[700px] scale-125">
             <Spline scene="https://prod.spline.design/qrNjQa2xGziKnV9R/scene.splinecode" />
           </div>
           
           <FloatingJiraBoard />
        </div>
      </main>

      {/* BOTTOM: INFINITE TICKER (Running Right to Left) */}
      <div className={`absolute bottom-0 w-full py-4 border-t overflow-hidden ${isDark ? 'bg-black/80 border-white/10' : 'bg-white/80 border-black/10'}`}>
        <motion.div 
          className="flex whitespace-nowrap gap-16"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
           {/* Repeated Items for Infinite Loop */}
           {[1,2,3,4].map((i) => (
             <div key={i} className="flex gap-16">
                <TickerItem text="🚀 Pavan pushed: 'feat: added spline robot'" time="2s ago" />
                <TickerItem text="✅ subham pushed: 'fix: forge resolver'" time="5s ago" />
                <TickerItem text="🔁 JIRA-12 moved to DONE" time="Just now" color="text-green-400" />
                <TickerItem text="🐛 JIRA-14 moved to IN PROGRESS" time="10s ago" color="text-yellow-400" />
             </div>
           ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// 2. FEATURES SECTION (EXPANDED TO 6 CARDS)
// ==========================================
function FeaturesSection({ id, theme, isDark }) {
  const features = [
    { title: "Git Triggered", desc: "Listens for push events directly from GitHub or GitLab via Forge Webtriggers.", icon: <GitCommit /> },
    { title: "Zero Context Switching", desc: "Never leave VS Code to update a ticket again. Stay in your flow.", icon: <Zap /> },
    { title: "Quality Gates", desc: "Automatically moves tickets to 'Done' only if tests and linting pass.", icon: <CheckCircle /> },
    { title: "Secure by Design", desc: "Runs entirely on Atlassian infrastructure. No external servers needed.", icon: <Shield /> },
    { title: "Real-time Sync", desc: "Updates appear instantly on the board for all team members.", icon: <Activity /> },
    { title: "Multi-Repo Support", desc: "Link multiple Git repositories to a single Jira Project effortlessly.", icon: <Globe /> },
  ];

  return (
    <section id={id} className="h-screen snap-start flex flex-col justify-center items-center px-6 relative">
      <div className="max-w-7xl mx-auto w-full h-full flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">Workflow for <span className="text-purple-500">Devs</span></h2>
          <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Everything you need to automate your sprints.</p>
        </motion.div>
        
        {/* 6-Card Grid with Staggered Animation */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, idx) => (
            <motion.div variants={fadeInUp} key={idx}>
              <FeatureCard 
                title={f.title} 
                content={f.desc} 
                icon={f.icon} 
                theme={theme} 
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// 3. DOCS SECTION (BOOK PAGE FLIP STYLE)
// ==========================================
function DocsSection({ id, theme, isDark }) {
  const [pageIndex, setPageIndex] = useState(0);
  
  // EXPANDED CONTENT FOR PAGES
  const pages = [
    { 
      title: "Page 1: Installation & Setup", 
      subtitle: "Getting Started with Forge",
      content: `1. Clone the Repository:
   git clone https://github.com/Pavan/Devconsole-bot.git

2. Install Dependencies:
   npm install
   npm install -g @forge/cli

3. Login to Forge:
   forge login

4. Deploy the App:
   forge deploy
   
   This command compiles the Next.js frontend and pushes the Resolver backend to Atlassian's cloud.` 
    },
    { 
      title: "Page 2: Configuration", 
      subtitle: "Linking Git to Jira",
      content: `1. Generate Webtrigger URL:
   Run 'forge webtrigger' to get your unique endpoint.

2. Configure GitHub Webhook:
  Go to GitHub Repo > Settings > Webhooks.
  Paste the Forge URL. Select 'Just the push event'.

3. Authorize Jira:
  Open the DevConsole app in your Jira sidebar.
  Click "Authorize" to grant the bot permission to move tickets.` 
    },
    { 
      title: "Page 3: Usage Guide", 
      subtitle: "Commit Message Rules",
      content: `To trigger automation, your commit messages must follow this format:

   "KEY-123: Message"

Examples:
✅ "SCRUM-12: Fixed login bug" (Moves to Done)
✅ "SCRUM-14: Started work on UI" (Moves to In Progress)

The bot will automatically comment on the ticket if your code fails linting checks.` 
    }
  ];

  const nextPage = () => setPageIndex((prev) => (prev + 1) % pages.length);
  const prevPage = () => setPageIndex((prev) => (prev - 1 + pages.length) % pages.length);

  return (
    <section id={id} className={`h-screen snap-start flex flex-col justify-center items-center px-6 ${isDark ? 'bg-zinc-950' : 'bg-purple-50'}`}>
        <motion.div 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4"><BookOpen size={40} className="text-purple-500" /></div>
          <h2 className="text-4xl font-bold">Documentation</h2>
        </motion.div>
        
        {/* BOOK CONTAINER */}
        <div className="relative w-full max-w-4xl h-[500px] flex items-center gap-4">
            
            {/* Left Arrow */}
            <button onClick={prevPage} className={`p-3 rounded-full hover:bg-purple-500 hover:text-white transition ${isDark ? 'bg-zinc-900 text-gray-400' : 'bg-white text-gray-600 shadow-md'}`}>
                <ChevronLeft size={24} />
            </button>

            {/* The Page */}
            <div className={`flex-1 h-full relative overflow-hidden rounded-r-2xl rounded-l-md border-l-8 shadow-2xl
              ${isDark ? 'bg-zinc-900 border-l-purple-700 border-zinc-800' : 'bg-white border-l-purple-600 border-gray-200'}`}>
               
               <AnimatePresence mode="wait">
                 <motion.div
                   key={pageIndex}
                   initial={{ opacity: 0, x: 200, rotateY: -10 }}
                   animate={{ opacity: 1, x: 0, rotateY: 0 }}
                   exit={{ opacity: 0, x: -200, rotateY: 10 }}
                   transition={{ duration: 0.4 }}
                   className="absolute inset-0 p-12 flex flex-col justify-center"
                 >
                    <div className="text-sm font-mono text-purple-500 mb-2 uppercase tracking-widest">{pages[pageIndex].subtitle}</div>
                    <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>{pages[pageIndex].title}</h3>
                    <pre className={`font-mono text-sm leading-loose whitespace-pre-wrap p-6 rounded-xl overflow-x-auto
                      ${isDark ? 'bg-black/50 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                        {pages[pageIndex].content}
                    </pre>
                    
                    <div className="absolute bottom-6 right-8 text-xs font-mono opacity-50">
                        Page {pageIndex + 1} of {pages.length}
                    </div>
                 </motion.div>
               </AnimatePresence>
            </div>

            {/* Right Arrow */}
            <button onClick={nextPage} className={`p-3 rounded-full hover:bg-purple-500 hover:text-white transition ${isDark ? 'bg-zinc-900 text-gray-400' : 'bg-white text-gray-600 shadow-md'}`}>
                <ChevronRight size={24} />
            </button>
        </div>

        {/* Page Dots */}
        <div className="flex gap-3 mt-8">
            {pages.map((_, idx) => (
                <button 
                    key={idx} 
                    onClick={() => setPageIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-all ${idx === pageIndex ? 'bg-purple-500 w-8' : 'bg-gray-500 opacity-50'}`}
                />
            ))}
        </div>
    </section>
  );
}

// ==========================================
function DemoSection({ id, theme, isDark }) {
    return (
        <section id={id} className="h-screen snap-start flex flex-col justify-center items-center px-6 relative">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl w-full text-center"
            >
                <div className="mb-10 flex flex-col items-center">
                    <div className="p-3 bg-red-500/10 rounded-full mb-4 text-red-500">
                        <Youtube size={32} />
                    </div>
                    <h2 className="text-5xl font-bold mb-4">See It In <span className="text-red-500">Action</span></h2>
                    <p className={`text-xl max-w-2xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Watch how we automate the entire sprint workflow from a single git push.
                    </p>
                </div>

                {/* Video Container - 16:9 Aspect Ratio with Glow */}
                <div className={`relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border
                     ${isDark ? 'border-white/10 bg-zinc-900 shadow-[0_0_50px_rgba(239,68,68,0.2)]' : 'border-gray-200 bg-white shadow-xl'}`}>
                    
                    {/* YOUTUBE IFRAME */}
                    <iframe 
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/YOUR_VIDEO_ID_HERE" // REPLACE THIS ID
                        title="DevConsole Demo"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>

                    {/* Optional: Decorative elements behind the video */}
                    <div className="absolute -z-10 top-0 left-0 w-full h-full bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-50 blur-3xl pointer-events-none"></div>
                </div>
            </motion.div>
        </section>
    );
}
// ==========================================
// 5. FOOTER SECTION (GLOWING & ARRANGED)
// ==========================================
function FooterSection({ theme, isDark }) {
    return (
        <section className={`h-[50vh] snap-start flex flex-col justify-between p-20 relative overflow-hidden
          ${isDark ? 'bg-black' : 'bg-white'}`}>
            
            {/* Glowing Footer Background */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-purple-900/20 blur-[120px] pointer-events-none" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
                <div className="col-span-2">
                    <h1 className="text-4xl font-bold mb-4 tracking-tighter">DEV CONSOLE<span className="text-purple-500">.</span></h1>
                    <p className={`max-w-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Accelerating teamwork through Atlassian Forge automation. Built for the Codegeist 2025 Hackathon.
                    </p>
                    <div className="mt-6 flex gap-4">
                        <SocialIcon icon={<Github size={20} />} isDark={isDark} />
                        <SocialIcon icon={<Globe size={20} />} isDark={isDark} />
                        <SocialIcon icon={<Code size={20} />} isDark={isDark} />
                    </div>
                </div>
                <div>
                    <h4 className={`font-bold mb-6 text-sm tracking-widest uppercase ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Product</h4>
                    <ul className={`space-y-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        <li className="hover:text-purple-500 cursor-pointer transition">Features</li>
                        <li className="hover:text-purple-500 cursor-pointer transition">Integration</li>
                        <li className="hover:text-purple-500 cursor-pointer transition">Security</li>
                        <li className="hover:text-purple-500 cursor-pointer transition">Changelog</li>
                    </ul>
                </div>
                <div>
                    <h4 className={`font-bold mb-6 text-sm tracking-widest uppercase ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Team</h4>
                    <ul className={`space-y-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                        <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"/> Subham (Backend)</li>
                        <li className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"/> Pavan (Frontend)</li>
                        <li className="flex items-center gap-2"><div className="w-2 h-2 bg-purple-500 rounded-full"/> Pavan (Design)</li>
                    </ul>
                </div>
            </div>
            
            <div className={`border-t pt-10 flex justify-between text-sm relative z-10
                ${isDark ? 'border-white/10 text-gray-500' : 'border-black/10 text-gray-400'}`}>
                <p>© 2025  Dev Console.</p>
                <p>Designed with Spline & Next.js</p>
            </div>
        </section>
    )
}

// ==========================================
// HELPERS & SUB-COMPONENTS
// ==========================================

function OrbitingIcon({ icon, radius, duration, angle, theme }) {
    return (
        <motion.div
            className={`absolute z-0 p-3 rounded-full shadow-2xl backdrop-blur-sm
            ${theme === 'dark' ? 'bg-zinc-900/80 text-white border border-white/10' : 'bg-white/80 text-black border border-gray-200'}`}
            initial={{ rotate: angle }}
            animate={{ rotate: angle + 360 }}
            transition={{ duration: duration, repeat: Infinity, ease: "linear" }}
            style={{
                top: "50%", left: "50%",
                marginTop: -25, marginLeft: -25, 
                width: 50, height: 50,
                transformOrigin: `${radius}px center`
            }}
        >
            <motion.div animate={{ rotate: -(angle + 360) }} transition={{ duration: duration, repeat: Infinity, ease: "linear" }}>
                {icon}
            </motion.div>
        </motion.div>
    )
}

function FloatingJiraBoard() {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-20 right-0 w-64 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 transform rotate-[-5deg] z-0 shadow-2xl"
        >
            <div className="flex justify-between mb-4 border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-gray-400">JIRA BOARD</span>
                <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500"/> <div className="w-2 h-2 rounded-full bg-yellow-500"/></div>
            </div>
            <div className="flex gap-2 h-32">
                <div className="flex-1 bg-white/5 rounded flex items-center justify-center">
                    <span className="text-[10px] text-gray-600">TODO</span>
                </div>
                <div className="flex-1 bg-white/5 rounded relative overflow-hidden">
                     <motion.div 
                        animate={{ y: [100, 0], opacity: [0, 1] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                        className="absolute top-2 left-2 right-2 h-8 bg-blue-500 rounded shadow-lg"
                     />
                </div>
            </div>
        </motion.div>
    )
}

function FeatureCard({ title, content, icon, theme }) {
    const isDark = theme === 'dark';
    return (
        <div className={`p-8 rounded-3xl border h-full flex flex-col justify-start transition-all hover:scale-105 duration-300
            ${isDark ? 'bg-zinc-900/50 border-zinc-800 hover:border-purple-500/50 hover:bg-zinc-900' : 'bg-white border-gray-200 shadow-xl hover:shadow-2xl'}`}>
            <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-purple-500
                ${isDark ? 'bg-white/5' : 'bg-purple-50'}`}>
                {icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{content}</p>
        </div>
    )
}

function TickerItem({ text, time, color = "text-gray-400" }) {
    return (
        <div className="flex items-center gap-2 text-sm font-mono">
            <span className={color}>&gt;</span>
            <span className="text-gray-500">{text}</span>
            <span className="text-xs text-gray-600">[{time}]</span>
        </div>
    );
}

function SocialIcon({ icon, isDark }) {
    return (
        <div className={`p-3 rounded-full cursor-pointer transition
            ${isDark ? 'bg-white/5 hover:bg-white/10 hover:text-purple-400' : 'bg-gray-100 hover:bg-gray-200 hover:text-purple-600'}`}>
            {icon}
        </div>
    )
}