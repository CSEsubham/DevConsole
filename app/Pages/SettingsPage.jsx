// app/Pages/SettingsPage.jsx
"use client";
import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { X, Check, Link, Zap, Users, Save } from "lucide-react";

// just oorike saradaki mock data anuko

const INITIAL_RULES_STATE = {
    commitFormatCheck: true,
    qualityGateTests: false,
    autoCommentStatus: true,
};

// settings page bro 
export default function SettingsPage({ project, onBack, isDark }) {
    
    const [rules, setRules] = useState(INITIAL_RULES_STATE);

    const CardClass = isDark ? 'bg-zinc-900 border-white/10' : 'bg-white border-gray-200 shadow-lg';
    const InputClass = isDark ? 'bg-black/50 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-800';
    const TextClass = isDark ? 'text-gray-300' : 'text-gray-700';

    
    const handleRuleToggle = useCallback((ruleName) => {
        setRules(prev => ({
            ...prev,
            [ruleName]: !prev[ruleName]
        }));
    }, []);

    
    const handleSaveChanges = useCallback(() => {
        console.log(`[API MOCK] Saving configuration for project: ${project.jiraKey}`);
        console.log('New Rules to be sent to Forge Backend:', rules);

        alert(`Settings saved successfully for ${project.name}!`); 
    }, [project.jiraKey, project.name, rules]);


    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="p-8 relative max-w-5xl mx-auto"
        >
            {/* Back Button */}
            <button 
                onClick={onBack} 
                className={`flex items-center gap-2 mb-8 text-sm font-medium hover:text-purple-500 transition 
                    ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
                <X size={16} /> Back to Sprint Board
            </button>

            
            <h1 className="text-3xl font-bold mb-1">
                Settings: {project.name}
            </h1>
            <p className={`text-sm mb-10 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                Configure Git integration and automation rules for this project.
            </p>

            
            <SectionCard title="Project Linking" icon={<Link />} isDark={isDark}>
                <DetailRow label="Jira Project Key" value={project.jiraKey} isDark={isDark} status="Linked" />
                <DetailRow label="GitHub Repository" value={project.repo} isDark={isDark} status="Enabled" />
                <InputSection label="Webhook Endpoint" value={`https://forge.atlassian.net/webtrigger/${project.id}`} readOnly isDark={isDark} />
            </SectionCard>

            
            <SectionCard title="Automation Rules" icon={<Zap />} isDark={isDark}>
                <RuleToggle 
                    label="Commit Message Format Check" 
                    description="Requires tickets IDs (e.g., SCRUM-12) in commit messages." 
                    checked={rules.commitFormatCheck}
                    onClick={() => handleRuleToggle('commitFormatCheck')}
                    isDark={isDark}
                />
                <RuleToggle 
                    label="Quality Gate: Run ESLint/Tests" 
                    description="Only move to 'Done' if the last CI/CD run passed." 
                    checked={rules.qualityGateTests}
                    onClick={() => handleRuleToggle('qualityGateTests')}
                    isDark={isDark}
                />
                <RuleToggle 
                    label="Auto-Comment on Status Change" 
                    description="Post a comment in Jira citing the commit hash." 
                    checked={rules.autoCommentStatus}
                    onClick={() => handleRuleToggle('autoCommentStatus')}
                    isDark={isDark}
                />
            </SectionCard>

            
            <SectionCard title="Team & Access" icon={<Users />} isDark={isDark}>
                <DetailRow label="Scrum Master" value="Subham (Admin)" isDark={isDark} status="Active" />
                <DetailRow label="Frontend Dev" value="Pavan" isDark={isDark} status="Active" />
                <DetailRow label="Animation/DB" value="Kumar" isDark={isDark} status="Inactive" />
            </SectionCard>

            
            <div className="flex justify-end mt-10">
                <button 
                    onClick={handleSaveChanges}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-500 transition shadow-lg shadow-purple-900/30"
                >
                    <Save size={18} /> Save Changes
                </button>
            </div>

        </motion.div>
    );
}



function SectionCard({ title, icon, children, isDark }) {
    const CardClass = isDark ? 'bg-zinc-900 border-white/10' : 'bg-white border-gray-200 shadow-lg';
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`p-6 rounded-2xl mb-8 ${CardClass}`}
        >
            <h2 className={`flex items-center gap-3 text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                {icon} {title}
            </h2>
            <div className="space-y-4">
                {children}
            </div>
        </motion.div>
    );
}

function DetailRow({ label, value, status, isDark }) {
    const TextClass = isDark ? 'text-gray-400' : 'text-gray-600';
    const StatusColor = status === 'Linked' || status === 'Enabled' || status === 'Active' ? 'text-green-500' : 'text-red-500';
    return (
        <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-b-0">
            <span className={TextClass}>{label}</span>
            <div className="flex items-center gap-3">
                {status && (
                    <span className={`text-xs font-mono ${StatusColor}`}>
                        {status}
                    </span>
                )}
                <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{value}</span>
            </div>
        </div>
    );
}

function RuleToggle({ label, description, checked, isDark, onClick }) {
    const ToggleColor = checked ? 'bg-green-600' : (isDark ? 'bg-gray-700' : 'bg-gray-400');
    const TextColor = isDark ? 'text-gray-200' : 'text-gray-800';
    return (
        <div className="flex justify-between items-start py-3 border-b border-white/5 last:border-b-0">
            <div className="max-w-md">
                <span className={`font-semibold ${TextColor}`}>{label}</span>
                <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{description}</p>
            </div>
            <div
                role="switch"
                tabIndex={0}
                aria-checked={checked}
                onClick={onClick}
                onKeyDown={(e) => {
                    const key = e.key || e.keyCode;
                    if (key === 'Enter' || key === ' ' || key === 'Spacebar' || key === 13 || key === 32) {
                        if (e.key === ' ' || e.keyCode === 32) e.preventDefault();
                        onClick();
                    }
                }}
                className={`relative inline-flex items-center h-6 rounded-full w-11 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${ToggleColor}`}
            >
                <motion.span 
                    aria-hidden="true"
                    animate={{ x: checked ? "24px" : "4px" }}
                    className="inline-block w-4 h-4 transform bg-white rounded-full transition-transform"
                />
            </div>
        </div>
    );
}

function InputSection({ label, value, readOnly, isDark }) {
    const InputClass = isDark ? 'bg-black/50 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-800';
    const TextColor = isDark ? 'text-gray-400' : 'text-gray-600';
    return (
        <div>
            <label className={`block text-sm font-medium mb-1 ${TextColor}`}>{label}</label>
            <input
                type="text"
                readOnly={readOnly}
                value={value}
                className={`w-full p-2 text-sm rounded-lg border focus:ring-purple-500 focus:border-purple-500 ${InputClass}`}
            />
        </div>
    );
}