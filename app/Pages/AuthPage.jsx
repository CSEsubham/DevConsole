// app/Pages/AuthPage.jsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, Key, Github, Users, Chrome, Check, ArrowRight, Lock, Code, Zap, GitBranch 
} from "lucide-react"; 

/**
 * AuthPage component
 * @param {{ onLogin: Function, theme: 'dark'|'light' }} props
 */
export default function AuthPage({ onLogin, theme }) {
  const isDark = theme === 'dark';
  const [isRegister, setIsRegister] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // FIX #4: State for 2FA code
  const [twoFactorCode, setTwoFactorCode] = useState('');
  
  // FIX #1: State to track if Jira is connected
  const [isJiraConnected, setIsJiraConnected] = useState(false);

  const CardClass = isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-white/70 border-gray-200 text-gray-900';
  const InputClass = isDark ? 'bg-black/60 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-800';
  const ButtonClass = isDark ? 'bg-purple-600 hover:bg-purple-500' : 'bg-purple-600 hover:bg-purple-700';
  const LinkClass = isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700';

  const handleManualAuth = (e) => {
    e.preventDefault();
    // Simulate successful login/registration
    setCurrentStep(2); // Move to 2FA step
  };

  // FIX #3: Generic handler for Step 1 OAuth buttons
  const handleOAuthLogin = () => {
    // Simulate OAuth success
    setCurrentStep(2);
  };

  const handle2FAComplete = () => {
    // Move to the Onboarding/Setup step (Step 3)
    setCurrentStep(3);
  };

  // FIX #2: Handle Jira Connection in Step 3
  const handleConnectJira = () => {
    setIsJiraConnected(true);
  };

  // FIX #1: Enforce Jira Requirement
  const handleFinishSetup = () => {
    if (!isJiraConnected) {
        alert("You must authorize Jira access to continue.");
        return;
    }
    onLogin();
  };

  return (
    <div className={`flex items-center justify-center min-h-screen relative p-4 
      ${isDark ? 'bg-black' : 'bg-gray-50'}`}>
      
      
      <div className={`absolute top-0 left-0 w-full h-96 blur-[150px] pointer-events-none transition-colors duration-500 
        ${isDark ? 'bg-purple-900/40' : 'bg-purple-200/40'}`} />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`w-full max-w-md p-8 rounded-2xl shadow-2xl backdrop-blur-xl z-10 ${CardClass}`}
      >
        <h2 className="text-3xl font-bold mb-2">
          {/* Dynamic Header */}
          {currentStep === 1 
            ? (isRegister ? 'Create Your Account' : 'Welcome Back')
            : currentStep === 2 ? 'Two-Factor Authentication' : 'Final Setup Required'}
        </h2>
        <p className="mb-8 text-sm text-gray-400">
          {/* Dynamic Subheader */}
          {currentStep === 1 
            ? 'Sign in to access your automated sprint boards.'
            : currentStep === 2 ? 'Enter the code sent to your device to verify.' : 'Connect your Jira and Git accounts to enable automation.'}
        </p>
        
        <AnimatePresence mode="wait">
          {/* STEP 1: LOGIN/REGISTER FORM */}
          {currentStep === 1 ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* OAUTH SECTION */}
              <div className="space-y-3 mb-6">
                {/* FIX #3: Added onClick handlers */}
                <OAuthButton icon={<Github size={20} />} label="Continue with GitHub" isDark={isDark} onClick={handleOAuthLogin} />
                <OAuthButton icon={<GitBranch size={20} />} label="Continue with Bitbucket" isDark={isDark} onClick={handleOAuthLogin} />
                <OAuthButton icon={<Users size={20} />} label="Continue with Jira" isDark={isDark} onClick={handleOAuthLogin} />
                <OAuthButton icon={<Chrome size={20} />} label="Continue with Google" isDark={isDark} onClick={handleOAuthLogin} />
                
                <div className="flex items-center my-4">
                  <div className="flex-grow border-t border-gray-600/30"></div>
                  <span className="flex-shrink mx-4 text-sm text-gray-500">OR</span>
                  <div className="flex-grow border-t border-gray-600/30"></div>
                </div>
              </div>

              {/* MANUAL FORM */}
              <form onSubmit={handleManualAuth} className="space-y-4">
                <InputGroup icon={<Mail size={20} />} label="Email" type="email" value={email} onChange={setEmail} InputClass={InputClass} isDark={isDark} />
                <InputGroup icon={<Key size={20} />} label="Password" type="password" value={password} onChange={setPassword} InputClass={InputClass} isDark={isDark} />
                
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  type="submit" 
                  className={`w-full flex justify-center items-center gap-2 p-3 rounded-xl font-semibold text-white transition ${ButtonClass}`}
                >
                  {isRegister ? 'Register & Verify' : 'Sign In'} <ArrowRight size={18} />
                </motion.button>
              </form>

              {/* SWITCHER */}
              <p className={`text-center mt-6 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {isRegister ? 'Already have an account? ' : 'Don\'t have an account? '}
                <button onClick={() => setIsRegister(!isRegister)} className={`font-semibold ${LinkClass}`}>
                  {isRegister ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </motion.div>
          
          /* STEP 2: 2FA VERIFICATION */
          ) : currentStep === 2 ? (
            <motion.div key="2fa" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex justify-center mb-6">
                 <Lock size={48} className="text-purple-500" />
              </div>
              <p className={`text-center mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                A 6-digit code has been sent to your primary device.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); handle2FAComplete(); }} className="space-y-4">
                {/* FIX #4: Added value and onChange for 2FA */}
                <InputGroup 
                    icon={<Code size={20} />} 
                    label="6-Digit Code" 
                    type="text" 
                    maxLength={6} 
                    value={twoFactorCode} 
                    onChange={setTwoFactorCode} 
                    InputClass={InputClass} 
                    isDark={isDark} 
                />
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  type="submit" 
                  className={`w-full flex justify-center items-center gap-2 p-3 rounded-xl font-semibold text-white transition ${ButtonClass}`}
                >
                  Verify and Continue <Check size={18} />
                </motion.button>
              </form>
            </motion.div>
          
          /* STEP 3: ONBOARDING / SETUP */
          ) : currentStep === 3 ? (
            <motion.div key="onboarding" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="mb-8 text-sm text-gray-400">
                Connect your Jira and Git accounts to enable automation.
              </p>
              
              <div className="space-y-4">
                {/* FIX #2: Added onClick handler for Jira */}
                <OAuthButton 
                  icon={isJiraConnected ? <Check size={20} className="text-green-500"/> : <Zap size={20} />} 
                  label={isJiraConnected ? "Jira Authorized" : "1. Authorize Jira Access (Required)"}
                  isDark={isDark} 
                  status={isJiraConnected ? "Connected" : "Required"}
                  onClick={handleConnectJira}
                />
                
                {/* Added Bitbucket here as requested */}
                <OAuthButton 
                  icon={<Github size={20} />} 
                  label="2. Connect GitHub/GitLab Repo" 
                  isDark={isDark} 
                  status="Optional"
                  onClick={() => {}} // Placeholder logic
                />
                <OAuthButton 
                  icon={<GitBranch size={20} />} 
                  label="3. Link Bitbucket" 
                  isDark={isDark} 
                  status="Optional"
                  onClick={() => {}} // Placeholder logic
                />
              </div>

              {/* FIX #1: Button Logic updated */}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                onClick={handleFinishSetup} 
                className={`w-full mt-8 flex justify-center items-center gap-2 p-3 rounded-xl font-semibold transition 
                    ${isJiraConnected 
                        ? 'bg-green-600 text-white hover:bg-green-500' 
                        : 'bg-gray-500 text-gray-300 cursor-not-allowed'}`}
              >
                {isJiraConnected ? "Go to Dashboard" : "Authorize Jira to Continue"} <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          
          ) : null} {/* Fallback for ternary chain */}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

// FIX #5: Added onClick prop and type="button"
function OAuthButton({ icon, label, isDark, status, onClick }) {
  const StatusText = status === 'Required' 
    ? <span className="text-xs font-semibold text-red-400">REQUIRED</span> 
    : status === 'Optional' 
    ? <span className="text-xs font-semibold text-purple-400">OPTIONAL</span>
    : status === 'Connected'
    ? <span className="text-xs font-semibold text-green-400">CONNECTED</span>
    : null;

  return (
    <button 
      type="button" 
      onClick={onClick} 
      className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors 
      ${isDark ? 'border-white/20 hover:bg-white/10 text-white' : 'border-gray-300 hover:bg-gray-100 text-gray-800'}`}
    >
      <div className="flex items-center gap-3">
          {icon}
          <span className="font-medium text-sm">{label}</span>
      </div>
      {StatusText}
    </button>
  );
}

function InputGroup({ icon, label, type, value, onChange, InputClass, isDark, ...props }) {
    const TextColor = isDark ? 'text-gray-400' : 'text-gray-600';
    return (
        <div>
            <label className={`block text-sm font-medium mb-1 ${TextColor}`}>{label}</label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                    {icon}
                </div>
                <input
                    type={type}
                    value={value}
                    // Fix: Directly passing value to parent state setter
                    onChange={(e) => onChange && onChange(e.target.value)}
                    className={`w-full pl-10 pr-4 p-3 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition ${InputClass}`}
                    required
                    {...props}
                />
            </div>
        </div>
    );
}