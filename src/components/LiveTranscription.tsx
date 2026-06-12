import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Globe, Download, FileText, ChevronRight, Volume2 } from "lucide-react";

interface SpeechSnippet {
  id: number;
  speaker: string;
  text: string;
  translations: Record<string, string>;
}

const mockSpeechScript: SpeechSnippet[] = [
  {
    id: 1,
    speaker: "Host (Mesgebu)",
    text: "Welcome to MBO Live! I am so excited to stream with you guys today directly from Addis Ababa.",
    translations: {
      English: "Welcome to MBO Live! I am so excited to stream with you guys today directly from Addis Ababa.",
      Amharic: "እንኳን ወደ MBO Live በሰላም መጣችሁ! ዛሬ ከአዲስ አበባ በቀጥታ ከእናንተ ጋር ለመገናኘት በጣም ደስተኛ ነኝ።",
      Arabic: "مرحباً بكم في MBO Live! أنا متحمس جداً للبث معكم اليوم مباشرة من أديس أبابا.",
      French: "Bienvenue sur MBO Live ! Je suis ravi de streamer avec vous aujourd'hui depuis Addis-Abeba.",
      Spanish: "¡Bienvenidos a MBO Live! Estoy muy emocionado de transmitir hoy con ustedes directamente desde Addis Abeba."
    }
  },
  {
    id: 2,
    speaker: "Co-host (Sarah)",
    text: "Thank you for joining! Don't forget to tap your screens to send Roses, and check out our Trending categories.",
    translations: {
      English: "Thank you for joining! Don't forget to tap your screens to send Roses, and check out our Trending categories.",
      Amharic: "ስለተቀላቀሉን እናመሰግናለን! ጽጌረዳዎችን ለመላክ ስክሪንዎን መጫኑን አይርሱ፣ አዝማሚያዎችንም ይመልከቱ።",
      Arabic: "شكراً لانضمامكم! لا تنسوا النقر على شاشاتكم لإرسال الورود، وتفقدوا الفئات الرائجة.",
      French: "Merci de nous rejoindre ! N'oubliez pas de tapoter vos écrans pour envoyer des Roses, et découvrez nos catégories tendance.",
      Spanish: "¡Gracias por unirse! No olviden tocar sus pantallas para enviar Rosas y ver nuestras categorías en tendencia."
    }
  },
  {
    id: 3,
    speaker: "Guest (Chinedu)",
    text: "Big shoutout to West Africa locked in! We are about to start the live rhythm challenge in five minutes.",
    translations: {
      English: "Big shoutout to West Africa locked in! We are about to start the live rhythm challenge in five minutes.",
      Amharic: "ለምዕራብ አፍሪካ ትልቅ ምስጋና ይግባው! ከአምስት ደቂቃ በኋላ የቀጥታ የባህል ምት ፈተና እንጀምራለን።",
      Arabic: "تحية كبيرة لغرب أفريقيا! نحن على وشك بدء تحدي الإيقاع المباشر في غضون خمس دقائق.",
      French: "Un grand coucou à l'Afrique de l'Ouest ! Nous allons commencer le défi de rythme live dans cinq minutes.",
      Spanish: "¡Un gran saludo a África Occidental! Estamos a punto de comenzar el desafío de ritmo en vivo en cinco minutos."
    }
  }
];

export default function LiveTranscription() {
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [selectedLang, setSelectedLang] = useState<"English" | "Amharic" | "Arabic" | "French" | "Spanish">("English");
  const [completedSnippets, setCompletedSnippets] = useState<SpeechSnippet[]>([]);
  const [currentActiveSnippet, setCurrentActiveSnippet] = useState<SpeechSnippet | null>(null);
  const [tickerIndex, setTickerIndex] = useState(0);

  // Simulation timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTranscribing) {
      interval = setInterval(() => {
        if (tickerIndex < mockSpeechScript.length) {
          const currentMock = mockSpeechScript[tickerIndex];
          // Set current transcribing text
          setCurrentActiveSnippet(currentMock);
          
          // Complete a chunk and move forward
          setCompletedSnippets((prev) => {
            if (prev.find(s => s.id === currentMock.id)) return prev;
            return [...prev, currentMock];
          });
          
          setTickerIndex((prev) => prev + 1);
        } else {
          // Loop-simulation reset or complete
          setIsTranscribing(false);
          setTickerIndex(0);
        }
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isTranscribing, tickerIndex]);

  const toggleTranscription = () => {
    if (!isTranscribing) {
      setCompletedSnippets([]);
      setTickerIndex(0);
      setIsTranscribing(true);
    } else {
      setIsTranscribing(false);
    }
  };

  const handleDownloadText = () => {
    const list = completedSnippets.length > 0 ? completedSnippets : mockSpeechScript;
    const content = list
      .map((s) => `${s.speaker}: ${s.translations[selectedLang]}`)
      .join("\n\n");
    
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mbo-live-transcript-${selectedLang.toLowerCase()}.txt`;
    link.click();
  };

  const handleExportPDF = () => {
    alert(`Exporting high fidelity PDF with branding: MBO-Live-Transcription-${selectedLang}.pdf`);
  };

  const triggerMockSpeech = (txt: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(txt);
      utterance.lang = selectedLang === "English" ? "en-US" : selectedLang === "Spanish" ? "es-ES" : "en-US";
      window.speechSynthesis.speak(utterance);
    } else {
      alert(`TTS playing voice clip: "${txt}"`);
    }
  };

  return (
    <div id="live-transcription-section" className="bg-slate-900 border border-purple-500/20 rounded-2xl p-5 text-slate-100 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-purple-500/10 mb-4 gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-purple-500/20 text-purple-400 rounded-xl">
            <Mic className={`w-5 h-5 ${isTranscribing ? "animate-bounce" : ""}`} />
          </div>
          <div>
            <h3 className="font-bold text-white text-md font-sans">
              Real-Time Transcription Page
            </h3>
            <p className="text-[11px] text-slate-400">Multi-lingual audio-to-text with AI instant translators</p>
          </div>
        </div>

        {/* Language Selection */}
        <div className="flex items-center space-x-1">
          <Globe className="w-3.5 h-3.5 text-purple-400 mr-1" />
          <select
            id="translation-lang-select"
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value as any)}
            className="bg-slate-950 border border-purple-500/30 text-xs px-2.5 py-1.5 rounded-lg text-slate-200 outline-none"
          >
            <option value="English">English 🇬🇧</option>
            <option value="Amharic">Amharic 🇪🇹</option>
            <option value="Arabic">Arabic 🇸🇦</option>
            <option value="French">French 🇫🇷</option>
            <option value="Spanish">Spanish 🇪🇸</option>
          </select>
        </div>
      </div>

      {/* Transcription Frame Panel */}
      <div className="bg-slate-950/70 rounded-xl p-4 min-h-[180px] border border-purple-500/5 relative mb-4">
        {/* Caption Feed */}
        <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
          {completedSnippets.length === 0 && !isTranscribing && (
            <div className="text-center py-10 text-slate-500 text-xs font-sans">
              <MicOff className="w-8 h-8 mx-auto mb-2 opacity-40 text-purple-400" />
              <p>Transcription feed is idle. Tap "Start Capturing" below to capture speech</p>
            </div>
          )}

          {completedSnippets.map((snippet) => (
            <div key={snippet.id} className="p-3 bg-slate-900 border border-purple-900/40 rounded-xl relative group transition-all duration-150">
              <div className="flex justify-between items-center text-[10px] text-purple-300 font-bold mb-1">
                <span>{snippet.speaker}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-100 text-slate-500">Live ✓</span>
              </div>
              <p className="text-xs text-slate-200 font-sans leading-relaxed">
                {snippet.translations[selectedLang]}
              </p>
              
              {/* Optional Text-To-Speech simulation */}
              <button
                onClick={() => triggerMockSpeech(snippet.translations[selectedLang])}
                className="absolute right-2 top-2 p-1 bg-slate-800 hover:bg-purple-600 rounded text-slate-400 hover:text-white"
                title="Speak text"
              >
                <Volume2 className="w-3 h-3" />
              </button>
            </div>
          ))}

          {/* Rolling active transcriber preview */}
          {isTranscribing && currentActiveSnippet && (
            <div className="p-3 bg-purple-950/20 border border-dashed border-purple-500/30 rounded-xl flex items-center space-x-2 animate-pulse">
              <div className="w-1.5 h-1.5 bg-red-400 rounded-full animate-ping" />
              <div className="text-[11px] text-slate-300 italic font-mono flex-1">
                Transcribing: {currentActiveSnippet.translations[selectedLang].substring(0, 30)}...
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Buttons and controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-purple-500/10">
        <button
          id="listen-transcribe-trigger"
          onClick={toggleTranscription}
          className={`w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-300 ${
            isTranscribing
              ? "bg-red-500/25 border border-red-500/40 text-red-400"
              : "bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-900/30"
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>{isTranscribing ? "Pause Capturing" : "Start Capturing Mic"}</span>
        </button>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={handleDownloadText}
            className="flex-1 sm:flex-initial px-4 py-2 border border-slate-700 hover:border-purple-500 hover:bg-purple-600/10 text-slate-200 text-xs font-bold rounded-lg transition-all duration-150 flex items-center justify-center space-x-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </button>
          
          <button
            onClick={handleExportPDF}
            className="flex-1 sm:flex-initial px-4 py-2 border border-slate-700 hover:border-purple-500 hover:bg-purple-600/10 text-slate-200 text-xs font-bold rounded-lg transition-all duration-150 flex items-center justify-center space-x-2"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
