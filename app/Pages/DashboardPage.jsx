// app/Pages/DashboardPage.jsx
"use client";
import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SettingsPage from './SettingsPage';
import confetti from 'canvas-confetti';

import { 
  GitCommit, 
Layout,
 Settings,
   LogOut,
   Bell,
   PlayCircle, 
  Sun,
 Moon,
  ChevronDown,
   Folder, 
   Briefcase 
} from "lucide-react";


// NEEKOSAME ADD CHESA SUBHAM IVI JUST TRAIL KI MATRAME

const PROJECTS_MOCK_DATA = [
  {
    id: "proj_1", name: "RCODE Website", jiraKey: "WEB", repo: "Pavan1222-dev/Rcode-web",
    tasks: [
      { id: "WEB-10", title: "Setup Next.js Repo", status: "DONE", type: "feat" },
      { id: "WEB-11", title: "Design Landing Page", status: "DONE", type: "design" },
      { id: "WEB-12", title: "Fix Mobile Navbar", status: "TODO", type: "fix" },
    ]
  },
  {
    id: "proj_2", name: "Forge Automation Bot", jiraKey: "SCRUM", repo: "Pavan1222-dev/forge-bot",
    tasks: [
      { id: "SCRUM-105", title: "Create API Resolvers", status: "IN_PROGRESS", type: "feat" },
      { id: "SCRUM-106", title: "Integrate Spline 3D", status: "TODO", type: "feat" },
      { id: "SCRUM-107", title: "Test Webtriggers", status: "TODO", type: "fix" },
    ]
  },
];

// HOOKULU anni ikkada rasa choosko
const useProjectApi = () => {
    const [projects, setProjects] = useState(PROJECTS_MOCK_DATA);
    const [selectedId, setSelectedId] = useState(PROJECTS_MOCK_DATA[0].id);

    const currentProject = useMemo(() => 
        projects.find(p => p.id === selectedId) || projects[0], [projects, selectedId]
    );

    // fetching ikkada avudhi mana projects ki
    const fetchAllProjects = useCallback(() => {
        return projects;
    }, [projects]);
    
    // task status kosam 
    const updateTaskStatus = useCallback((taskId, newStatus) => {
        setProjects(prevProjects => prevProjects.map(p => ({
            ...p,
            tasks: p.id === selectedId ? p.tasks.map(t => 
                t.id === taskId ? { ...t, status: newStatus } : t
            ) : p.tasks
        })));
    }, [selectedId]);

    // chusi kangaru padaku antha AI mahimaye edho naku ardham ainanthavaraku nenu rasa
    const triggerSimulatedPush = useCallback(() => {
        const todoTask = currentProject.tasks.find(t => t.status === "TODO");
        const progressTask = currentProject.tasks.find(t => t.status === "IN_PROGRESS");
        let taskIdToUpdate = null;
        let newStatus = null;

        if (progressTask) {
            taskIdToUpdate = progressTask.id;
            newStatus = "DONE";
        } else if (todoTask) {
            taskIdToUpdate = todoTask.id;
            newStatus = "IN_PROGRESS";
        }
        
        if (taskIdToUpdate) {
             
             updateTaskStatus(taskIdToUpdate, newStatus);
             return true; // Push success aithe appudu 
        }
        return false; 
    }, [currentProject, updateTaskStatus]);

    return {
        projects,
        currentProject,
        selectedId,
        setSelectedId,
        triggerSimulatedPush,
        currentTasks: currentProject.tasks, 
        totalTasks: currentProject.tasks.length,
    };
};


// main ga dashbboard ki ikkada hook

export default function DashboardPage({ onLogout, theme, toggleTheme }) {
    const api = useProjectApi(); 
    const simulateTimer = useRef(null);

    const [isSimulating, setIsSimulating] = useState(false);
    const [isProjectMenuOpen, setIsProjectMenuOpen] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    
    const isDark = theme === 'dark';
    
    
    const isProjectComplete = useMemo(() => 
        api.currentTasks.length > 0 && api.currentTasks.every(t => t.status === "DONE")
    , [api.currentTasks]);

    // last lo chinna animation kosam adhedho confetti anta
    useEffect(() => {
        if (isProjectComplete) {
            triggerConfetti();
        }
    }, [isProjectComplete]);

    // Cleanup any pending simulate timer when the component unmounts
    useEffect(() => {
        return () => {
            if (simulateTimer.current) {
                clearTimeout(simulateTimer.current);
                simulateTimer.current = null;
            }
        };
    }, []);

    const handleSimulatePush = () => {
        if (isProjectComplete) {
            triggerConfetti();
            return;
        }

        setIsSimulating(true);
        simulateTimer.current = setTimeout(() => {
            const success = api.triggerSimulatedPush();
            console.log('[SIMULATE_PUSH] success:', success);
            setIsSimulating(false);
            simulateTimer.current = null;
        }, 1500);
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className={`flex min-h-screen font-sans transition-colors duration-500
                ${isDark ? 'bg-black text-white selection:bg-purple-500/30' : 'bg-gray-50 text-gray-900 selection:bg-purple-200'}`}
        >
            {/* SIDE LO BAR NUV ANUKUNEDHI KADHU */}
            <aside className={`w-20 md:w-64 fixed h-full z-20 border-r flex flex-col justify-between p-4 backdrop-blur-xl transition-all
                ${isDark ? 'bg-black/40 border-white/10' : 'bg-white/60 border-gray-200'}`}>
                <div>
                    
                    <div className="flex items-center gap-3 px-2 mb-8">
                        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
                            <GitCommit className="text-white" size={20} />
                        </div>
                        <span className="hidden md:block font-bold text-xl tracking-wider">DEV CONSOLE</span>
                    </div>

                    {/* PROJECT MARCHANIKI IDHI */}
                    <ProjectSwitcher 
                        api={api} 
                        isDark={isDark} 
                        isOpen={isProjectMenuOpen} 
                        setIsOpen={setIsProjectMenuOpen} 
                    />

                    
                    <nav className="space-y-2">
                        <NavItem icon={<Layout />} label="Sprint Board" active={!showSettings} isDark={isDark} onClick={() => setShowSettings(false)} />
                        <NavItem icon={<Settings />} label="Settings" active={showSettings} isDark={isDark} onClick={() => setShowSettings(true)} />
                    </nav>
                </div>

                
                <div className="space-y-4">
                    <button onClick={toggleTheme} className={`flex items-center gap-3 px-4 py-3 rounded-xl w-full transition ${isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}>
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                        <span className="hidden md:block text-sm font-medium">{isDark ? "Light Mode" : "Dark Mode"}</span>
                    </button>
                    <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 transition w-full">
                        <LogOut size={20} />
                        <span className="hidden md:block text-sm font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            
            <main className="flex-1 ml-20 md:ml-64 p-8 relative">
                <div className={`absolute top-0 left-0 w-full h-96 blur-[120px] pointer-events-none transition-colors duration-500
                    ${isDark ? 'bg-purple-900/20' : 'bg-purple-200/40'}`} />
                
                {showSettings ? (
                    <SettingsPage project={api.currentProject} onBack={() => setShowSettings(false)} isDark={isDark} />
                ) : (
                    <>
                        <Header currentProject={api.currentProject} isSimulating={isSimulating} handleSimulatePush={handleSimulatePush} isDark={isDark} />
                        
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full pb-20">
                            <Column title="TO DO" tasks={api.currentTasks.filter(t => t.status === "TODO")} color="bg-gray-400" isDark={isDark} />
                            <Column title="IN PROGRESS" tasks={api.currentTasks.filter(t => t.status === "IN_PROGRESS")} color="bg-blue-500" isDark={isDark} />
                            <Column title="DONE" tasks={api.currentTasks.filter(t => t.status === "DONE")} color="bg-green-500" isDark={isDark} />
                        </div>
                    </>
                )}
            </main>
        </motion.div>
    );
}


function Header({ currentProject, isSimulating, handleSimulatePush, isDark }) {
    return (
        <header className="flex flex-col md:flex-row justify-between md:items-center mb-10 relative z-10 gap-4">
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-3xl font-bold">{currentProject.name}</h1>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border
                        ${isDark ? 'bg-white/10 border-white/10 text-gray-300' : 'bg-black/5 border-black/5 text-gray-600'}`}>
                        {currentProject.jiraKey}
                    </span>
                </div>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'} text-sm flex items-center gap-2`}>
                    <GitCommit size={14} /> Linked Repo: 
                    <span className="font-mono text-purple-500">{currentProject.repo}</span>
                </p>
            </div>

            <div className="flex items-center gap-4">
                <button 
                    onClick={handleSimulatePush} 
                    disabled={isSimulating} 
                    className={`flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-all shadow-lg 
                    ${isSimulating 
                        ? 'bg-yellow-500/20 text-yellow-500' 
                        : 'bg-purple-600 text-white hover:bg-purple-500'}`}
                >
                    {isSimulating ? "Processing Push..." : <><PlayCircle size={18} /> Simulate Git Push</>}
                </button>
                <div className={`p-2 rounded-full border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200 shadow-sm'}`}>
                    <Bell size={20} className={isDark ? "text-gray-300" : "text-gray-600"} />
                </div>
            </div>
        </header>
    );
}

// Project Nunchi switch aithe avi chupinchali kada anduke idhi, avi ante inkevo kadhu ra rey..
function ProjectSwitcher({ api, isDark, isOpen, setIsOpen }) {
    return (
        <div className="relative mb-6 hidden md:block">
            <label className={`text-xs font-bold px-2 mb-2 block ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                CURRENT PROJECT
            </label>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all
                ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-gray-200 hover:border-purple-400 shadow-sm'}`}
            >
                <div className="flex items-center gap-3 overflow-hidden">
                    <Briefcase size={16} className="text-purple-500 shrink-0" />
                    <span className="text-sm font-medium truncate">{api.currentProject.name}</span>
                </div>
                <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}/>
            </button>

            
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`absolute top-full left-0 w-full mt-2 rounded-xl border shadow-2xl z-50 overflow-hidden
                        ${isDark ? 'bg-zinc-900 border-white/10' : 'bg-white border-gray-200'}`}
                    >
                        {api.projects.map(proj => (
                            <div 
                                key={proj.id}
                                onClick={() => api.setSelectedId(proj.id)}
                                className={`flex items-center gap-3 p-3 cursor-pointer text-sm transition-colors
                                ${api.selectedId === proj.id 
                                    ? (isDark ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-50 text-purple-700') 
                                    : (isDark ? 'hover:bg-white/5 text-gray-400' : 'hover:bg-gray-50 text-gray-600')}`}
                            >
                                <Folder size={14} />
                                <span className="truncate">{proj.name}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}


const triggerConfetti = () => {
    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#FFFFFF', '#22c55e'] // Purple, White, Green
    });
};



function Column({ title, tasks, color, isDark }) {


    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4">
                <div className={`w-3 h-3 rounded-full ${color}`}></div>
                <h3 className={`font-bold text-sm tracking-wide ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{title}</h3>
                <span className={`ml-auto text-xs px-2 py-1 rounded-full ${isDark ? 'text-gray-500 bg-white/5' : 'text-gray-600 bg-gray-200'}`}>
                    {tasks.length}
                </span>
            </div>
            <div className={`flex-1 border rounded-2xl p-4 space-y-3 backdrop-blur-sm min-h-[300px] transition-colors
                ${isDark ? 'bg-white/5 border-white/5' : 'bg-white/40 border-white/20 shadow-inner'}`}>
                <AnimatePresence mode='popLayout'>
                    {tasks.map((task) => <TaskCard key={task.id} task={task} isDark={isDark} />)}
                    {tasks.length === 0 && (
                        <div className={`h-full flex flex-col items-center justify-center text-sm italic opacity-50
                            ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                            No tickets in {title}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function TaskCard({ task, isDark }) {


    return (
        <motion.div 
            layoutId={task.id} 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.9 }}
            className={`p-4 border rounded-xl shadow-lg transition-colors cursor-default
                ${isDark 
                    ? 'bg-zinc-900/80 border-white/10 hover:border-purple-500/50' 
                    : 'bg-white border-gray-100 shadow-gray-200/50 hover:border-purple-300'}`}
        >
            <div className="flex justify-between items-start mb-2">
                <span className={`text-[10px] font-mono px-2 py-1 rounded border
                    ${isDark ? 'text-gray-500 bg-black/50 border-white/5' : 'text-gray-600 bg-gray-100 border-gray-200'}`}>
                    {task.id}
                </span>
                <div className={`w-2 h-2 rounded-full ${task.type === 'feat' ? 'bg-purple-500' : task.type === 'fix' ? 'bg-red-500' : 'bg-blue-400'}`}></div>
            </div>
            <h4 className={`font-medium text-sm ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{task.title}</h4>
            <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[8px] border
                        ${isDark ? 'bg-gray-700 border-black text-white' : 'bg-gray-200 border-white text-gray-600'}`}>
                        LK
                    </div>
                </div>
                <GitCommit size={14} className={isDark ? "text-gray-600" : "text-gray-400"} />
            </div>
        </motion.div>
    );
}



function NavItem({ icon, label, active, isDark,  onClick }) {
    return (
        <div 
            onClick={onClick}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all
                ${active 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' 
                    : isDark ? 'text-gray-400 hover:bg-white/5' : 'text-gray-500 hover:bg-gray-100'}`}>
            {icon}
            <span className="hidden md:block text-sm font-medium">{label}</span>
        </div>
    );
}