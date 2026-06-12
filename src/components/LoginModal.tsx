import React, { useState, useRef } from "react";
import { User } from "../types";
import { Smartphone, Mail, Globe, Sparkles, Check, CheckCircle, Video, UploadCloud, Smile, Award } from "lucide-react";

interface LoginModalProps {
  onLoginSuccess: (user: Partial<User>) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ onLoginSuccess, isOpen, onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [registerStep, setRegisterStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [username, setUsername] = useState("");
  const [agencyRequest, setAgencyRequest] = useState("Alpha Streaming House");
  const [userCountry, setUserCountry] = useState("Ethiopia");
  const [biometricScanned, setBiometricScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneOrEmail) {
      alert("Please enter a valid Phone Number or Email address.");
      return;
    }
    onLoginSuccess({
      username: phoneOrEmail.split("@")[0] || "Mezgebu_Fan_101",
      verificationLevel: "Face"
    });
    onClose();
  };

  const startRegistrationFaceScan = () => {
    setScanning(true);
    setProgress(0);

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { width: 320, height: 240 } })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play();
          }
        })
        .catch((e) => console.log("Webcam not available, fallback to beautiful abstract simulation mode", e));
    }

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setScanning(false);
          setBiometricScanned(true);
          return 100;
        }
        return p + 20;
      });
    }, 200);
  };

  const handleNextStep = () => {
    if (registerStep === 1) {
      if (!phoneOrEmail) {
        alert("Please enter Phone Number or Email to proceed.");
        return;
      }
      setRegisterStep(2);
    } else if (registerStep === 2) {
      if (!username) {
        alert("Please choose a custom display name.");
        return;
      }
      setRegisterStep(3);
    } else if (registerStep === 3) {
      if (!biometricScanned) {
        alert("Please complete biometric Face Verification to lock your stream details with compliance.");
        return;
      }
      setRegisterStep(4);
    } else if (registerStep === 4) {
      setRegisterStep(5);
    } else if (registerStep === 5) {
      // Completed, finalize user and log in!
      onLoginSuccess({
        username: username,
        country: userCountry,
        agencyName: agencyRequest,
        verificationLevel: "Fully Verified",
        userLevel: 2, // starting level
      });
      onClose();
    }
  };

  return (
    <div id="login-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-slate-900 border border-purple-500/20 rounded-3xl p-6 shadow-2xl text-slate-100 flex flex-col relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white font-extrabold text-sm"
        >
          ✕
        </button>

        {/* Brand Header */}
        <div className="text-center mb-5">
          <div className="inline-block py-1 px-3 bg-purple-500/10 border border-purple-500/20 rounded-full mb-2">
            <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest flex items-center space-x-1 justify-center">
              <Sparkles className="w-3.5 h-3.5 fill-yellow-500 mr-0.5" />
              <span>MBO-Live Portal</span>
            </span>
          </div>
          <h3 className="text-lg font-black tracking-tight text-white uppercase font-sans">
            Authentication Suite
          </h3>
        </div>

        {/* Tab switcher */}
        {registerStep === 1 && (
          <div className="flex bg-slate-950 rounded-xl p-1 mb-5 border border-purple-500/5">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-transform ${
                activeTab === "login"
                  ? "bg-purple-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-transform ${
                activeTab === "register"
                  ? "bg-purple-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Register Account
            </button>
          </div>
        )}

        {/* LOGIN FORM VIEW */}
        {activeTab === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 font-bold mb-1.5">Phone Number or Email</label>
              <div className="relative">
                <Smartphone className="absolute left-3.5 top-2.5 w-4 h-4 text-purple-400" />
                <input
                  id="login-phone-email-input"
                  type="text"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="e.g. +251 911 223 344 or name@domain.com"
                  className="w-full bg-slate-950 border border-purple-500/20 rounded-xl py-2 pl-10 pr-3 text-xs outline-none focus:border-yellow-500 font-medium"
                />
              </div>
            </div>

            <button
              id="submit-login"
              type="submit"
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all duration-150"
            >
              Secure Entrance
            </button>

            {/* Social federated oauth choices */}
            <div className="pt-4 border-t border-purple-500/10 text-center">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Or connect via</span>
              <div className="grid grid-cols-4 gap-2 mt-2.5">
                {[
                  { name: "Google", color: "bg-red-500/10 text-red-400 border-red-500/20" },
                  { name: "Apple", color: "bg-slate-800 text-white border-slate-705" },
                  { name: "Facebook", color: "bg-blue-600/10 text-blue-400 border-blue-500/20" },
                  { name: "Twitter", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
                ].map((social) => (
                  <button
                    key={social.name}
                    type="button"
                    onClick={() => {
                      onLoginSuccess({ username: `Social_${social.name}_User`, verificationLevel: "Face" });
                      onClose();
                    }}
                    className={`p-2 border rounded-xl text-[10px] font-bold transition-all duration-150 ${social.color}`}
                  >
                    {social.name}
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* REGISTRATION STEPS VIEW */}
        {activeTab === "register" && (
          <div className="space-y-4">
            {/* Step wizard indicators info lines */}
            <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-purple-500/5 mb-3">
              <span className="text-[10px] font-extrabold text-purple-300 uppercase tracking-widest">
                Step {registerStep} of 5: {
                  registerStep === 1 ? "Credentials Setup" :
                  registerStep === 2 ? "Profile Aesthetics" :
                  registerStep === 3 ? "Biometric Check" :
                  registerStep === 4 ? "Agency Contract" : "Application Approved"
                }
              </span>
              <span className="text-[10px] text-yellow-400 font-bold font-mono">
                {registerStep * 20}% Done
              </span>
            </div>

            {/* STEP 1: Phone / Email config */}
            {registerStep === 1 && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Establish your unique security credential identifier for continuous streaming login access.</p>
                <div>
                  <label className="block text-xs text-slate-400 font-bold mb-1.5">Phone or Email</label>
                  <input
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="e.g. +251-912-345678 or support@mbo.live"
                    className="w-full bg-slate-950 border border-purple-500/20 rounded-xl py-2 px-3 text-xs outline-none focus:border-yellow-500"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: Profile setup */}
            {registerStep === 2 && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Design your public brand identity, name, and registered broadcast region.</p>
                <div>
                  <label className="block text-xs text-slate-400 font-bold mb-1.5">Display Username</label>
                  <input
                    id="reg-username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Choose aesthetic creator handle"
                    className="w-full bg-slate-950 border border-purple-500/20 rounded-xl py-2 px-3 text-xs outline-none focus:border-yellow-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 font-bold mb-1.5">Select Region</label>
                  <select
                    value={userCountry}
                    onChange={(e) => setUserCountry(e.target.value)}
                    className="w-full bg-slate-950 border border-purple-500/20 text-xs px-3 py-2 rounded-xl text-slate-200 outline-none"
                  >
                    <option value="Ethiopia">Ethiopia 🇪🇹</option>
                    <option value="Nigeria">Nigeria 🇳🇬</option>
                    <option value="Kenya">Kenya 🇰🇪</option>
                    <option value="Ghana">Ghana 🇬🇭</option>
                    <option value="Global">Global 🌍</option>
                  </select>
                </div>
              </div>
            )}

            {/* STEP 3: Face ID Biometrics Camera mock */}
            {registerStep === 3 && (
              <div className="space-y-3 text-center">
                <p className="text-[11px] text-slate-400">Scan biometric face structure coordinates for automated live room rights validation.</p>
                
                <div className="relative w-36 h-36 mx-auto bg-slate-950 rounded-full border-2 border-purple-500/30 overflow-hidden flex items-center justify-center">
                  <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover scale-x-[-1]" />
                  {!videoRef.current?.srcObject && (
                    <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-500">
                      <Smile className="w-8 h-8 text-purple-400 mb-1" />
                      <span className="text-[9px]">Camera stream ready</span>
                    </div>
                  )}

                  {scanning && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400 animate-bounce" />
                  )}

                  {biometricScanned && (
                    <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                  )}
                </div>

                {!scanning && !biometricScanned && (
                  <button
                    type="button"
                    onClick={startRegistrationFaceScan}
                    className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold rounded-lg"
                  >
                    Initiate Scan
                  </button>
                )}

                {scanning && (
                  <div className="text-[10px] text-yellow-400 font-mono animate-pulse">
                    Scanning Face... {progress}%
                  </div>
                )}

                {biometricScanned && (
                  <p className="text-[10px] text-emerald-400">✓ Face Match secured (Confidence: 98.7%)</p>
                )}
              </div>
            )}

            {/* STEP 4: Agency application */}
            {registerStep === 4 && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Apply to an registered global talent agency to unlock massive multipliers and rewards eligibility.</p>
                <div>
                  <label className="block text-xs text-slate-400 font-bold mb-1.5">Agency Selection</label>
                  <select
                    value={agencyRequest}
                    onChange={(e) => setAgencyRequest(e.target.value)}
                    className="w-full bg-slate-950 border border-purple-500/20 text-xs px-3 py-2 rounded-xl text-slate-200 outline-none"
                  >
                    <option value="Alpha Streaming House">Alpha Streaming House (Premium)</option>
                    <option value="Addis Cultural Talent">Addis Cultural Talent (National)</option>
                    <option value="Afro beats Live Inc.">Afro beats Live Inc. (Global)</option>
                    <option value="Independent Creator Pool">Independent Creator Pool (Standard)</option>
                  </select>
                </div>
              </div>
            )}

            {/* STEP 5: Final application checklist & approval */}
            {registerStep === 5 && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Your compliance credentials and biometric checks has been approved instantly by internal AI systems!</p>
                <div className="space-y-2 bg-slate-950 p-3 rounded-xl border border-purple-500/10 text-xs">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Credentials Registered ✓</span>
                  </div>
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Biometric Match Verified ✓</span>
                  </div>
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    <span>Agency Contract Assigned ✓</span>
                  </div>
                </div>
              </div>
            )}

            {/* Register dynamic stepper buttons */}
            <button
              id="registration-stepper-btn-next"
              type="button"
              onClick={handleNextStep}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-150 flex items-center justify-center space-x-1"
            >
              <span>{registerStep === 5 ? "Submit & Open App" : "Proceed to next level"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
