import React, { useState } from "react";
import { Sparkles, Video, Share2, AlertTriangle, CheckCircle, Flame, FileText, Image as ImageIcon, Copy, Download, RefreshCw } from "lucide-react";

interface MockAnalysis {
  summary: string;
  duration: string;
  moments: { time: string; event: string; engagement: string }[];
  captions: { time: string; text: string }[];
  hashtags: string[];
  shortClips: { title: string; range: string; ratio: string }[];
  moderation: { check: string; status: "Safe" | "Warning" | "Flagged"; detail: string }[];
  posterQuote: string;
}

const mockPredefinedSelections = [
  {
    title: "Mesgebu's Acoustic Jazz Session",
    file: "mesgebu_jazz_v1.mp4",
    analysis: {
      summary: "An incredibly soulful acoustic jazz session in Addis Ababa featuring traditional Amharic rhythm overlays mixed with modern saxophone. The host interacted vibrantly with the crowd, resulting in huge trending scores.",
      duration: "12:14 mins livestream",
      moments: [
        { time: "01:24", event: "Opening cultural theme intro on Saxophone", engagement: "94% High" },
        { time: "03:15", event: "Viewer milestone: 5,000 active chatters", engagement: "89% Med" },
        { time: "05:40", event: "Premium Golden Dragon gift sent by user 'Dave1'", engagement: "150% Peak" },
        { time: "08:12", event: "Q&A with fan chat on music school tips", engagement: "81% Med" },
        { time: "11:58", event: "Final encore performance and streak bonuses", engagement: "98% High" }
      ],
      captions: [
        { time: "00:05", text: "Welcome to MBO Live! Today we are live in Addis Ababa! 🇪🇹" },
        { time: "01:30", text: "This saxophone rhythm is called Tizita, a highly soulful memory scale..." },
        { time: "05:43", text: "Oh my goodness! A Golden Dragon! Dave1, thank you so much for the love! 🙏" },
        { time: "09:10", text: "To play this, you start on standard pentatonic structure." }
      ],
      hashtags: ["#MBOlive", "#EthiopianJazz", "#SaxophoneLive", "#MusicStreamer", "#AfroBeatGrooves"],
      shortClips: [
        { title: "Golden Dragon React!", range: "05:35 - 06:10", ratio: "9:16 vertical" },
        { title: "Tizita Sax Routine", range: "01:10 - 02:30", ratio: "9:16 vertical" },
        { title: "MBO Live Shoutout", range: "08:00 - 08:45", ratio: "9:16 vertical" }
      ],
      moderation: [
        { check: "Nudity & Mature Content", status: "Safe" as const, detail: "Passed cosmetic check. Mod-AI score: 0.1%" },
        { check: "Violence & Aggression", status: "Safe" as const, detail: "Audio signature indicates ambient room acoustics." },
        { check: "Hate Speech & Harassment", status: "Safe" as const, detail: "Chat moderation and transcript cleared. 0 triggers." },
        { check: "Copyright & Audio Rights", status: "Warning" as const, detail: "Slight match with public domain track. Clear to monetize." }
      ],
      posterQuote: "Live Soul with Mezgebu: Where Tradition Meets the Modern Saxophone Beats."
    }
  },
  {
    title: "Chinedu's Afrobeats Masterclass",
    file: "chinedu_master_beats.mp4",
    analysis: {
      summary: "A high-octane production masterclass focusing on building polyrhythmic percussion lines and synth sound design. Featuring live collaborative beat challenges with other West African viewers.",
      duration: "15:45 mins livestream",
      moments: [
        { time: "02:10", event: "Drum pattern breakdown on Ableton", engagement: "88% Med" },
        { time: "05:12", event: "Special PK Battle entry with Ghanaian DJ", engagement: "160% Peak" },
        { time: "08:44", event: "Speed run beat challenge in under 3 mins", engagement: "99% Peak" },
        { time: "11:00", event: "Viewer feedback and audio rating session", engagement: "85% Med" },
        { time: "14:20", event: "Announcement of weekly leaderboard prizes", engagement: "92% High" }
      ],
      captions: [
        { time: "00:10", text: "Let's build a hit from scratch today family, let's go!" },
        { time: "03:00", text: "Adding the Shaker. Polyrhythm is what gives afrobeats its soul..." },
        { time: "05:20", text: "Look who's in! PK Battle begins, let's represent Lagos! 🇳🇬" },
        { time: "12:15", text: "Send your demos in my messages. I'll listen on screen 2." }
      ],
      hashtags: ["#AfrobeatsLive", "#MusicProducer", "#LagosMusic", "#BeatMaking", "#MBOliveStar"],
      shortClips: [
        { title: "Lagos vs Accra PK Battle", range: "05:10 - 06:40", ratio: "9:16 vertical" },
        { title: "3 Minute Beat Speedrun", range: "08:40 - 11:40", ratio: "9:16 vertical" },
        { title: "Acoustic Sample Secret", range: "03:10 - 04:00", ratio: "9:16 vertical" }
      ],
      moderation: [
        { check: "Nudity & Mature Content", status: "Safe" as const, detail: "Clean video checks. Score 0.05%" },
        { check: "Violence & Aggression", status: "Safe" as const, detail: "Energy metrics indicate artistic excitement." },
        { check: "Hate Speech & Harassment", status: "Safe" as const, detail: "Passed standard semantic dictionary filters." },
        { check: "Copyright & Audio Rights", status: "Safe" as const, detail: "All audio synthetic and royalty-free creations." }
      ],
      posterQuote: "Lagos Rhythms: Crafting Authentic African Grooves Live."
    }
  }
];

export default function AIVideoDashboard() {
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSubTab, setActiveSubTab] = useState<"highlights" | "marketing" | "moderation">("highlights");
  const [analyzedData, setAnalyzedData] = useState<MockAnalysis | null>(mockPredefinedSelections[0].analysis);
  const [customFile, setCustomFile] = useState<File | null>(null);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          // Set to current preset data or randomized
          setAnalyzedData(mockPredefinedSelections[selectedPreset].analysis);
          return 100;
        }
        return prev + 10;
      });
    }, 250);
  };

  const handlePresetChange = (idx: number) => {
    setSelectedPreset(idx);
    setAnalyzedData(null); // click analyze to generate
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCustomFile(e.target.files[0]);
      setAnalyzedData(null);
    }
  };

  const copyText = (txt: string) => {
    navigator.clipboard.writeText(txt);
    alert("Copied to clipboard!");
  };

  return (
    <div id="ai-video-dashboard-card" className="bg-slate-900 border border-purple-500/20 rounded-2xl p-5 text-slate-100 shadow-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-purple-500/10">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          <h3 className="font-bold text-white text-lg font-sans">
            AI Video Diagnostics & Marketing Studio
          </h3>
        </div>
        <div className="text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
          Powered by Gemini Pro
        </div>
      </div>

      {/* Preset selections */}
      <div className="mb-4">
        <label className="block text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
          Select stream to diagnose:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mockPredefinedSelections.map((preset, i) => (
            <button
              key={i}
              id={`preset-btn-${i}`}
              onClick={() => handlePresetChange(i)}
              className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all duration-200 ${
                selectedPreset === i
                  ? "bg-purple-600/20 border-yellow-500 text-yellow-400 shadow-md"
                  : "bg-slate-950/40 border-purple-500/10 text-slate-300 hover:bg-slate-800/40"
              }`}
            >
              <div className="flex items-center space-x-2">
                <Video className="w-4 h-4 text-purple-400" />
                <span>{preset.title}</span>
              </div>
              <span className="text-[10px] text-slate-500">{preset.analysis.duration}</span>
            </button>
          ))}
        </div>
      </div>

      {/* File Drag and Drop mock */}
      <div className="border border-dashed border-purple-500/20 bg-slate-950/50 rounded-xl p-4 text-center mb-5 hover:border-purple-500/50 transition-all duration-200">
        <p className="text-xs text-slate-400 mb-2">OR drag & drop your recorded high-res live stream MP4</p>
        <label className="inline-block cursor-pointer px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-all duration-150 border border-slate-700">
          <span>{customFile ? `Selected: ${customFile.name}` : "Browse Stream File"}</span>
          <input type="file" accept="video/*" className="hidden" onChange={handleFileUpload} />
        </label>
      </div>

      {/* Process control */}
      {!analyzedData && !isAnalyzing ? (
        <button
          id="trigger-ai-analysis"
          onClick={startAnalysis}
          className="w-full py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-yellow-500 text-slate-950 font-black text-sm rounded-xl hover:brightness-110 shadow-lg shadow-purple-900/50 tracking-wide font-sans flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 fill-slate-950 text-slate-950" />
          <span>RUN COMPREHENSIVE AI DIAGNOSTIC REPORT</span>
        </button>
      ) : isAnalyzing ? (
        <div id="ai-loading-container" className="space-y-2 p-4 bg-purple-500/5 border border-purple-500/20 rounded-xl">
          <div className="flex items-center justify-between text-xs text-purple-300 font-mono">
            <span className="flex items-center space-x-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Gemini is slicing stream elements, matching timestamps, transcripts & safety matrices...</span>
            </span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-yellow-400 rounded-full transition-all duration-200" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1">
            <span>[info] Captions transcribing...</span>
            <span>[info] Moderation check: 100% completed</span>
          </div>
        </div>
      ) : (
        // Results Panel
        <div className="space-y-4">
          <div className="flex space-x-1 p-0.5 bg-slate-950 border border-purple-500/10 rounded-xl">
            {(["highlights", "marketing", "moderation"] as const).map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubTab(sub)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-all duration-200 ${
                  activeSubTab === sub
                    ? "bg-purple-600/30 text-yellow-400 border border-purple-500/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {sub === "highlights" && "Moments & Stats"}
                {sub === "marketing" && "Marketing Kit"}
                {sub === "moderation" && "Safety Check"}
              </button>
            ))}
          </div>

          {/* Quick Summary overview */}
          <div className="p-3 bg-purple-950/20 border border-purple-500/10 rounded-xl text-xs line-clamp-3">
            <span className="text-yellow-400 font-black mr-1">AI INSIGHT SUMMARY:</span>
            {analyzedData?.summary}
          </div>

          {/* TAB 1: MOMENTS */}
          {activeSubTab === "highlights" && (
            <div id="ai-tab-highlights" className="space-y-3">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
                <span>Top 5 Highest Engagement Moments Detected</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </h4>
              <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                {analyzedData?.moments.map((mom, i) => (
                  <div key={i} className="p-2.5 bg-slate-950/60 rounded-xl border border-purple-500/5 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="font-mono text-xs px-2 py-0.5 bg-pink-500/20 text-pink-400 rounded-md font-bold">
                        {mom.time}
                      </div>
                      <span className="text-xs font-semibold text-slate-200">{mom.event}</span>
                    </div>
                    <span className="text-[10px] px-2 py-1 bg-yellow-400/10 text-yellow-400 font-black rounded font-mono">
                      {mom.engagement}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: MARKETING KIT */}
          {activeSubTab === "marketing" && (
            <div id="ai-tab-marketing" className="space-y-4">
              {/* Short clip markers */}
              <div>
                <h5 className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-2">Short Clips suggestions (Reels / TikTok / Shorts)</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {analyzedData?.shortClips.map((clip, idx) => (
                    <div key={idx} className="p-2 bg-slate-950 rounded-lg flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-200">{clip.title}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{clip.range} ({clip.ratio})</div>
                      </div>
                      <button
                        onClick={() => alert(`Clip extraction started! Downloading ${clip.title}`)}
                        className="p-1.5 bg-purple-600/30 hover:bg-purple-600 rounded-lg text-[10px] font-bold text-yellow-400"
                      >
                        Extract
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Captions & Hashtags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1.5">Auto-Generated Hashtags</h5>
                  <div className="flex flex-wrap gap-1">
                    {analyzedData?.hashtags.map((tag, idx) => (
                      <span
                        key={idx}
                        onClick={() => copyText(tag)}
                        className="text-[10px] px-1.5 py-0.5 bg-purple-900/30 text-purple-300 rounded cursor-pointer border border-purple-500/10 hover:border-yellow-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Promotional poster rendering canvas mockup */}
                <div>
                  <h5 className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1.5">Promotional Poster (9:16)</h5>
                  <div className="p-3 bg-gradient-to-br from-purple-900 to-slate-950 border border-yellow-500/40 rounded-xl relative overflow-hidden">
                    <div className="absolute top-1 right-2 text-[8px] font-bold text-yellow-400 tracking-widest">MBO LIVE STAR</div>
                    <div className="text-[11px] font-black text-slate-100 flex items-center space-x-1">
                      <Flame className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                      <span>TRENDING BROADCAST</span>
                    </div>
                    <div className="text-[10px] text-yellow-400 font-mono mt-1 font-bold italic">
                      "{analyzedData?.posterQuote}"
                    </div>
                    <button
                      onClick={() => alert("Downloading formatted high-res promo vertical poster PNG for Instagram Stories!")}
                      className="mt-2.5 w-full py-1 bg-yellow-400 hover:bg-yellow-300 text-slate-950 rounded font-black text-[10px] uppercase tracking-wider transition-all duration-150"
                    >
                      Export Poster Card
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SAFETY MODERATION */}
          {activeSubTab === "moderation" && (
            <div id="ai-tab-moderation" className="space-y-3">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Gemini Safety Auditing Dashboard</h4>
              <div className="space-y-2">
                {analyzedData?.moderation.map((check, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-950 border border-purple-500/10 rounded-xl flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      {check.status === "Safe" ? (
                        <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/15" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-yellow-500 fill-yellow-500/10" />
                      )}
                      <div>
                        <div className="font-bold text-slate-200">{check.check}</div>
                        <div className="text-[10px] text-slate-500">{check.detail}</div>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      check.status === "Safe"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-yellow-500/15 text-yellow-400"
                    }`}>
                      {check.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setAnalyzedData(null)}
              className="text-xs text-purple-400 hover:text-yellow-400 flex items-center space-x-1 font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset & Diagnose Another Stream</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
