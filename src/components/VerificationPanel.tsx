import React, { useState, useRef } from "react";
import { ShieldCheck, Calendar, RefreshCw, UploadCloud, Video, Camera, AlertCircle, Sparkles } from "lucide-react";

interface VerificationPanelProps {
  currentVerification: "None" | "Face" | "Agency" | "Fully Verified";
  daysRemaining: number;
  agencyName: string;
  onVerifyNow: (newStatus: "Face" | "Agency" | "Fully Verified") => void;
}

export default function VerificationPanel({
  currentVerification,
  daysRemaining,
  agencyName,
  onVerifyNow,
}: VerificationPanelProps) {
  const [activeStep, setActiveStep] = useState<"dashboard" | "cameraScan" | "uploadDocs">("dashboard");
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [faceConfidence, setFaceConfidence] = useState<number | null>(null);
  const [selectedDocType, setSelectedDocType] = useState<string>("National ID");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Simulated scan behavior
  const startFaceScan = () => {
    setScanning(true);
    setScanProgress(0);
    setFaceConfidence(null);

    // Ask for permission / enable simulated camera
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
      setScanProgress((v) => {
        if (v >= 100) {
          clearInterval(interval);
          setScanning(false);
          const mockConfidence = Math.floor(Math.random() * 6) + 94; // 94%-99%
          setFaceConfidence(mockConfidence);
          
          setTimeout(() => {
            // Apply verified state in global user
            onVerifyNow("Face");
            setActiveStep("dashboard");
          }, 1800);
          return 100;
        }
        return v + 10;
      });
    }, 250);
  };

  const handleDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Success: Your ${selectedDocType} has been securely uploaded. High-security compliance check will complete under 3 hours!`);
    onVerifyNow("Fully Verified");
    setActiveStep("dashboard");
  };

  const handleReauth = () => {
    setActiveStep("cameraScan");
    startFaceScan();
  };

  return (
    <div id="verification-panel" className="bg-slate-900 border border-purple-500/10 rounded-2xl p-5 text-slate-100 shadow-xl relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl font-sans" />

      {activeStep === "dashboard" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-purple-500/10">
            <div>
              <h3 className="font-bold text-white text-md">MBO-Live Creator verification</h3>
              <p className="text-[11px] text-slate-400">Manage Face ID authentication & official agency contracts</p>
            </div>
            <span className="p-1.5 bg-yellow-400/10 border border-yellow-500/30 text-yellow-400 text-xs px-2.5 py-1 rounded-full font-bold">
              Compliance Center
            </span>
          </div>

          {/* Verification Details Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Status 1: Face ID */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-purple-600/20 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Face ID Authentication</span>
                <span className={`w-2 h-2 rounded-full ${["Face", "Fully Verified"].includes(currentVerification) ? "bg-emerald-500 animate-pulse" : "bg-red-400"}`} />
              </div>
              <div className="text-sm font-extrabold text-white">
                {["Face", "Fully Verified"].includes(currentVerification) ? "✓ Active & Verified" : "⚠️ Needs Verification"}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Biometric face match coordinates are locked & secured.</p>
            </div>

            {/* Status 2: Agency Approved */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-purple-600/20 relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Agency Level Approval</span>
                <span className={`w-2 h-2 rounded-full ${["Agency", "Fully Verified"].includes(currentVerification) ? "bg-emerald-500 animate-pulse" : "bg-yellow-400"}`} />
              </div>
              <div className="text-sm font-extrabold text-white">
                {["Agency", "Fully Verified"].includes(currentVerification) ? `✓ Approved (${agencyName})` : "Pending Application Form"}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Authorized Agency: {agencyName || "MBO Standard Central"}</p>
            </div>
          </div>

          {/* Verification Timeline / Expiration alerts */}
          <div className="p-4 bg-purple-950/10 border border-purple-500/10 rounded-xl space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs gap-2">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                <span className="text-slate-200">Next Mandatory Re-verification:</span>
                <span className="font-bold text-yellow-400 font-mono">June 30, 2026</span>
              </div>
              <div className="px-3 py-1 bg-red-500/15 text-red-400 rounded-full text-[10px] font-black uppercase tracking-wider">
                {daysRemaining} Days Remaining
              </div>
            </div>
            <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${(daysRemaining / 30) * 100}%` }} />
            </div>
          </div>

          {/* Action trigger buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <button
              id="verify-now-btn"
              onClick={() => setActiveStep("cameraScan")}
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs rounded-xl transition-all duration-150 flex items-center justify-center space-x-1 uppercase"
            >
              <Camera className="w-4 h-4 text-purple-200" />
              <span>Verify Now</span>
            </button>

            <button
              id="upload-doc-btn"
              onClick={() => setActiveStep("uploadDocs")}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xs rounded-xl transition-all duration-150 flex items-center justify-center space-x-1 border border-slate-700 uppercase"
            >
              <UploadCloud className="w-4 h-4 text-slate-400" />
              <span>Upload Documents</span>
            </button>

            <button
              id="reauth-btn"
              onClick={handleReauth}
              className="px-4 py-2.5 bg-slate-950 hover:bg-slate-900 border border-purple-500/20 text-slate-400 hover:text-white font-extrabold text-xs rounded-xl transition-all duration-150 flex items-center justify-center space-x-1 uppercase"
            >
              <RefreshCw className="w-3.5 h-3.5 text-purple-500" />
              <span>Re-authenticate</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP: Camera Scan simulation */}
      {activeStep === "cameraScan" && (
        <div id="face-camera-scanner-view" className="space-y-4 text-center py-4">
          <h4 className="font-extrabold text-white text-md uppercase tracking-wide">3D Biometric Face Scan</h4>
          <p className="text-xs text-slate-400">Position your face within the frame and look directly into the camera.</p>

          <div className="relative w-48 h-48 mx-auto bg-slate-950 rounded-full border-4 border-purple-600 overflow-hidden flex items-center justify-center shadow-lg">
            {/* Real webcam view placeholder or real canvas */}
            <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover scale-x-[-1]" />
            {!videoRef.current?.srcObject && (
              <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-500">
                <Video className="w-10 h-10 mb-2 text-purple-500 animate-pulse" />
                <span className="text-[10px]">Accessing stream...</span>
              </div>
            )}

            {/* Glowing biometric laser overlay */}
            <div className="absolute top-0 left-0 w-full h-1 bg-yellow-400/80 animate-[bounce_2s_infinite] shadow-md shadow-yellow-400" />

            {/* Scanning details overlay */}
            {scanning && (
              <div className="absolute inset-x-0 bottom-4 bg-purple-950/90 text-[10px] text-yellow-400 py-1 font-bold">
                Analyzing Biometrics: {scanProgress}%
              </div>
            )}

            {faceConfidence && (
              <div className="absolute inset-0 bg-emerald-950/80 flex flex-col items-center justify-center text-emerald-400 text-xs">
                <ShieldCheck className="w-10 h-10 text-emerald-400 mb-1" />
                <span className="font-black">FACE REGISTERED</span>
                <span className="text-[10px] text-slate-300 font-mono mt-0.5">{faceConfidence}% Match Confidence</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-center space-x-3 pt-2">
            {!scanning && !faceConfidence && (
              <button
                id="camera-face-start-scan"
                onClick={startFaceScan}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-yellow-500 text-slate-950 font-black text-xs rounded-xl uppercase tracking-wider"
              >
                Scan My Face Now
              </button>
            )}

            <button
              onClick={() => {
                // stop webcam
                if (videoRef.current && videoRef.current.srcObject) {
                  const stream = videoRef.current.srcObject as MediaStream;
                  stream.getTracks().forEach(t => t.stop());
                }
                setActiveStep("dashboard");
              }}
              className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-350 text-xs rounded-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* STEP: Upload Documents */}
      {activeStep === "uploadDocs" && (
        <div id="step-docs-upload-container">
          <div className="pb-3 border-b border-slate-800 flex items-center justify-between mb-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest">Document Upload Panel</h4>
            <button onClick={() => setActiveStep("dashboard")} className="text-xs text-purple-400 hover:text-white">Back</button>
          </div>

          <form onSubmit={handleDocumentSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-slate-400 font-bold mb-1.5">Document Type Selection</label>
              <select
                value={selectedDocType}
                onChange={(e) => setSelectedDocType(e.target.value)}
                className="w-full bg-slate-950 border border-purple-500/20 text-xs px-3 py-2 rounded-xl text-slate-200 outline-none"
              >
                <option value="National ID">National ID Card / Passport (Ethiopia / Global)</option>
                <option value="Agency Contract">Registered Agency Contract / Agreement</option>
                <option value="Tax Certificate">E-Tax Authority Registration Certificate</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-purple-500/10 hover:border-purple-500/40 bg-slate-950 p-6 rounded-2xl text-center cursor-pointer transition-colors duration-150">
              <UploadCloud className="w-10 h-10 mx-auto text-purple-400 mb-2" />
              <p className="text-xs font-bold text-slate-250">Drop scanned PDF/JPEG file or browse</p>
              <p className="text-[10px] text-slate-500 mt-1">Accepting file types: PNG, JPG, PDF up to 10MB</p>
              <input
                type="file"
                className="hidden"
                id="doc-upload-file-picker"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setUploadedFiles([e.target.files[0].name]);
                  }
                }}
              />
              <label htmlFor="doc-upload-file-picker" className="inline-block px-3 py-1 bg-slate-850 hover:bg-slate-800 text-slate-300 text-[10px] font-bold rounded-lg mt-3 border border-slate-700">
                Browse Files
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex items-center justify-between">
                <span>Selected: {uploadedFiles[0]}</span>
                <span className="text-[10px] font-black uppercase">Ready</span>
              </div>
            )}

            <button
              id="submit-auth-doc-upload"
              type="submit"
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl"
            >
              Submit Upload to Compliance Department
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
