import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Trophy, Users, Database, 
  Cpu, Monitor, Target, Lightbulb, Brain, Zap,
  CheckCircle, MessageSquare, Search,
  FileText, BarChart, GitBranch, Code, Layers,
  Globe, Maximize2, Minimize2,
  Menu, X, Play, Pause, Share2, HelpCircle,
  Eye, EyeOff, Target as TargetIcon, Calendar
} from 'lucide-react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProgressBar, setShowProgressBar] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const slides = [
    <Slide1_TitlePage />,
    <Slide2_Plan />,
    <Slide3_Context />,
    <Slide4_Architecture />,
    <Slide5_RAG />,
    <Slide6_Chatbot />,
    <Slide7_Interface />,
    <Slide8_Features />,
    <Slide9_Tech />,
    <Slide10_Results />,
    <Slide11_Conclusion />
  ];

  const slidesTitles = [
    "Assistant CAN 2025", 
    "Plan de Présentation", 
    "Contexte & Problématique", 
    "Architecture du Système",
    "Système RAG FAISS", 
    "Chatbot Intelligent", 
    "Interface Streamlit", 
    "Fonctionnalités Principales",
    "Stack Technique", 
    "Résultats & Performance", 
    "Conclusion & Perspectives"
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setCurrentSlide(0);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    } else {
      setCurrentSlide(slides.length - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setSidebarOpen(false);
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  const toggleAutoPlay = () => {
    setAutoPlay(!autoPlay);
  };

  // Auto-play logic
  useEffect(() => {
    let interval;
    if (autoPlay) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoPlay, currentSlide]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch(e.key) {
        case 'ArrowRight':
        case ' ':
          nextSlide();
          break;
        case 'ArrowLeft':
          prevSlide();
          break;
        case 'f':
        case 'F':
          toggleFullScreen();
          break;
        case 'a':
        case 'A':
          toggleAutoPlay();
          break;
        case 'm':
        case 'M':
          setSidebarOpen(!sidebarOpen);
          break;
        case 'h':
        case 'H':
          setShowHelp(!showHelp);
          break;
        case 'Escape':
          setSidebarOpen(false);
          setShowHelp(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide, sidebarOpen, showHelp]);

  // Calculate progress
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="relative w-screen h-screen flex flex-col bg-gradient-to-br from-green-950 via-teal-900 to-cyan-950 overflow-hidden">
      {/* Progress Bar */}
      {showProgressBar && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-800/30 z-50">
          <div 
            className="h-full bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Top Action Bar */}
      <div className="fixed top-3 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-3 py-1.5 shadow-2xl">
        <button
          onClick={() => setAutoPlay(!autoPlay)}
          className="w-7 h-7 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
          title="Auto-play (A)"
        >
          {autoPlay ? <Pause size={12} /> : <Play size={12} />}
        </button>
        <button
          onClick={toggleFullScreen}
          className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
          title="Plein écran (F)"
        >
          {isFullScreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
        </button>
        <button
          onClick={() => setShowProgressBar(!showProgressBar)}
          className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center hover:scale-110 transition-transform"
          title="Barre de progression"
        >
          {showProgressBar ? <Eye size={12} /> : <EyeOff size={12} />}
        </button>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center hover:scale-110 transition-transform"
          title="Aide (H)"
        >
          <HelpCircle size={12} />
        </button>
      </div>

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-3 left-3 z-50 w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        title="Menu (M)"
      >
        {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
      </button>

      {/* Header */}
      <header className="bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-xl shadow-lg z-40 py-2.5 border-b border-gray-200/50 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-30"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center shadow-lg">
                <div className="text-white text-sm font-bold">SBI</div>
              </div>
            </div>
            <div className="h-5 w-px bg-gradient-to-b from-blue-400 to-purple-400 rounded-full"></div>
            <div className="ml-2">
              <h1 className="text-base font-black bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                ⚽ Assistant CAN 2025
              </h1>
              <p className="text-xs text-gray-600 font-medium">
                Chatbot RAG avec Llama 3.2 & FAISS
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg font-black text-white text-xs shadow-lg">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <div className={`
        fixed left-0 top-0 h-full w-56 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-xl 
        shadow-2xl z-50 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        border-r border-gray-200/50
      `}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-bold text-gray-800">Navigation</h2>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="p-1 rounded hover:bg-gray-100 transition-colors"
            >
              <X size={14} className="text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`
                  w-full flex items-center gap-2 p-2 rounded-lg transition-all duration-300 text-xs
                  ${index === currentSlide 
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-md' 
                    : 'hover:bg-gray-100 text-gray-700'
                  }
                `}
              >
                <div className={`
                  w-5 h-5 rounded flex items-center justify-center text-xs font-bold
                  ${index === currentSlide 
                    ? 'bg-white/20' 
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  {index + 1}
                </div>
                <div className="flex-1 text-left truncate">
                  <div className="font-medium">{slidesTitles[index]}</div>
                </div>
                {index === currentSlide && (
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-700 mb-2">Raccourcis clavier</h3>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <kbd className="px-1 py-0.5 bg-gray-100 border rounded text-[10px]">←</kbd>
                  <span className="text-gray-600">Précédent</span>
                </div>
                <div className="flex items-center justify-between">
                  <kbd className="px-1 py-0.5 bg-gray-100 border rounded text-[10px]">→</kbd>
                  <span className="text-gray-600">Suivant</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <kbd className="px-1 py-0.5 bg-gray-100 border rounded text-[10px]">F</kbd>
                  <span className="text-gray-600">Plein écran</span>
                </div>
                <div className="flex items-center justify-between">
                  <kbd className="px-1 py-0.5 bg-gray-100 border rounded text-[10px]">A</kbd>
                  <span className="text-gray-600">Auto-play</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-3 overflow-auto">
        <div 
          key={currentSlide} 
          className="relative w-full max-w-4xl bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xl p-4 min-h-[62vh] animate-slideIn border border-gray-200/50 overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)`,
              backgroundSize: '30px 30px'
            }}></div>
          </div>
          
          {/* Slide indicator */}
          <div className="absolute top-2 right-2 z-10">
            <div className="px-2 py-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full text-white text-[10px] font-bold shadow-md flex items-center gap-1">
              <span className="truncate max-w-[100px]">{slidesTitles[currentSlide]}</span>
              <span className="w-1 h-1 bg-white rounded-full"></span>
              <span>{currentSlide + 1}</span>
            </div>
          </div>

          <div className="relative z-10 h-full">
            {slides[currentSlide]}
          </div>
        </div>
      </main>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-white/95 to-white/90 backdrop-blur-xl shadow-lg py-2 px-3 flex items-center justify-between z-30 border-t border-gray-200/50">
        <div className="flex items-center gap-2">
          <button 
            onClick={prevSlide} 
            disabled={currentSlide === 0}
            className="group w-9 h-9 rounded-full bg-gradient-to-r from-green-600 to-teal-600 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed relative overflow-hidden"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Slide Dots */}
        <div className="flex gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-7 h-1.5 bg-gradient-to-r from-green-600 to-teal-600 shadow-md rounded-full' 
                  : 'w-1.5 h-1.5 bg-gray-300 hover:bg-gray-400 rounded-full hover:w-3'
              }`}
              title={`${slidesTitles[index]} - Slide ${index + 1}`}
            >
              {index === currentSlide && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-1 py-0.5 bg-gray-800 text-white text-[10px] rounded shadow whitespace-nowrap">
                  {index + 1}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={nextSlide} 
            disabled={currentSlide === slides.length - 1}
            className="group w-9 h-9 rounded-full bg-gradient-to-r from-green-600 to-teal-600 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed relative overflow-hidden"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </nav>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-white/95 to-white/90 py-1.5 text-center border-t border-gray-200/50 backdrop-blur-sm">
        <div className="flex flex-wrap justify-center items-center gap-2 text-gray-700 text-[10px]">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center">
              <span className="text-[10px] font-bold">←→</span>
            </div>
            <span className="font-medium">Navigation</span>
          </div>
          <div className="h-2.5 w-px bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center">
              <span className="text-[10px] font-bold">␣</span>
            </div>
            <span className="font-medium">Slide suivante</span>
          </div>
          <div className="h-2.5 w-px bg-gray-300"></div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center">
              <span className="text-[10px] font-bold">F</span>
            </div>
            <span className="font-medium">Plein écran</span>
          </div>
          <div className="h-2.5 w-px bg-gray-300"></div>
          <div className="text-gray-600 text-[10px]">
            Présenté par Imane EL-WARRAQI • SBI 2025
          </div>
        </div>
      </footer>

      {/* Auto-play Indicator */}
      {autoPlay && (
        <div className="fixed bottom-3 left-3 z-50 px-2 py-1 bg-gradient-to-r from-green-500 to-teal-500 text-white text-[10px] rounded-full shadow-xl flex items-center gap-1.5 animate-pulse">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          Auto-play
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from { 
            opacity: 0; 
            transform: translateY(8px) scale(0.99); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        .animate-slideIn { 
          animation: slideIn 0.25s ease-out; 
        }
        
        :fullscreen {
          background: linear-gradient(135deg, #064e3b 0%, #115e59 50%, #164e63 100%);
        }
      `}</style>
    </div>
  );
}

// ============================================
// SLIDES - OPTIMISÉES POUR 100% ZOOM
// ============================================

function Slide1_TitlePage() {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-3.5">
      <div className="text-center">
        <div className="relative inline-block mb-3">
          <div className="absolute -inset-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-full blur opacity-20"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center text-3xl shadow-2xl">
            ⚽
          </div>
        </div>
        <p className="text-green-600 text-xs font-bold">SBI Student Challenge 2025</p>
      </div>

      <div>
        <h1 className="text-lg font-black text-center bg-gradient-to-r from-green-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
          Assistant Intelligent
        </h1>
        <h2 className="text-xl font-black text-center bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mt-1">
          CAN 2025
        </h2>
      </div>

      <div className="relative w-full max-w-xs">
        <div className="relative bg-gradient-to-r from-green-600 to-teal-600 text-white px-3 py-4 rounded-xl shadow-xl">
          <h2 className="text-sm font-bold mb-2 text-center">Présenté par</h2>
          <div className="text-center">
            <p className="text-base font-semibold mb-1">Imane EL-WARRAQI</p>
            <div className="w-16 h-0.5 bg-white/40 mx-auto my-2 rounded-full"></div>
            <p className="text-xs opacity-90">Projet SBI - Système de Business Intelligence</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 text-[10px] text-gray-700 mt-3">
        <div className="flex flex-col items-center gap-1 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg">
          <Code size={12} className="text-blue-600" />
          <span className="font-semibold text-center">Python + Streamlit</span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg">
          <Brain size={12} className="text-purple-600" />
          <span className="font-semibold text-center">Llama 3.2</span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg">
          <Database size={12} className="text-green-600" />
          <span className="font-semibold text-center">FAISS + JSON</span>
        </div>
        <div className="flex flex-col items-center gap-1 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg">
          <Globe size={12} className="text-cyan-600" />
          <span className="font-semibold text-center">247 Documents</span>
        </div>
      </div>
    </div>
  );
}

function Slide2_Plan() {
  const sections = [
    { icon: '🎯', title: 'Contexte & Problématique', color: 'red' },
    { icon: '🏗️', title: 'Architecture Système', color: 'blue' },
    { icon: '📚', title: 'Système RAG FAISS', color: 'green' },
    { icon: '🤖', title: 'Chatbot Smart', color: 'purple' },
    { icon: '💻', title: 'Interface Streamlit', color: 'indigo' },
    { icon: '⚡', title: 'Fonctionnalités', color: 'yellow' },
    { icon: '🛠️', title: 'Stack Technique', color: 'gray' },
    { icon: '📊', title: 'Résultats', color: 'teal' },
    { icon: '🚀', title: 'Conclusion', color: 'violet' }
  ];

  return (
    <div>
      <div className="text-center mb-3">
        <h1 className="text-base font-bold mb-1 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
          📋 Plan de Présentation
        </h1>
        <p className="text-gray-600 text-xs">9 sections pour tout comprendre</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {sections.map((section, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-2 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-1.5">
              <div className="text-xl">{section.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 flex items-center justify-center bg-gray-100 rounded text-[10px] font-bold text-gray-700">
                    {index + 1}
                  </div>
                  <h3 className="font-bold text-gray-800 text-xs">{section.title}</h3>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 bg-gray-50 rounded-lg p-2 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-800 text-xs mb-0.5">Temps estimé : 15-20 minutes</h3>
            <p className="text-gray-600 text-[10px]">Présentation complète avec démonstrations</p>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="text-center">
              <div className="text-sm font-bold text-green-600">9</div>
              <div className="text-[10px] text-gray-500">Sections</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-blue-600">20</div>
              <div className="text-[10px] text-gray-500">Slides</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slide3_Context() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        🎯 Contexte & Problématique
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        <div className="bg-red-50 rounded-lg p-2.5 border-l-2 border-red-500">
          <div className="flex items-center gap-1.5 mb-2">
            <Target size={16} className="text-red-600" />
            <h3 className="font-bold text-red-700 text-xs">Problématique</h3>
          </div>
          <ul className="space-y-1.5 text-[10px]">
            {["Informations dispersées", "Réponses lentes", "Analyses complexes"].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-600 mr-1.5">→</span>
                <span className="text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-green-50 rounded-lg p-2.5 border-l-2 border-green-500">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={16} className="text-green-600" />
            <h3 className="font-bold text-green-700 text-xs">Solution</h3>
          </div>
          <ul className="space-y-1.5 text-[10px]">
            {["Chatbot RAG", "FAISS performant", "100% gratuit"].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-600 mr-1.5">✓</span>
                <span className="text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-2.5 text-white">
        <h3 className="font-bold text-center mb-2 text-xs">✨ Fonctionnalités Clés</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { icon: '💬', title: 'Chat' },
            { icon: '⚔️', title: 'Comparer' },
            { icon: '🔮', title: 'Prédire' },
            { icon: '📝', title: 'Résumer' }
          ].map((feature, index) => (
            <div key={index} className="bg-white/10 rounded p-1.5 text-center">
              <div className="text-lg mb-0.5">{feature.icon}</div>
              <div className="font-bold text-[10px]">{feature.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide4_Architecture() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        🏗️ Architecture
      </h1>

      <div className="space-y-2 mb-3">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg p-2">
          <div className="flex items-center gap-1.5">
            <Monitor size={16} />
            <div>
              <h3 className="font-bold text-xs">Interface Streamlit</h3>
              <p className="text-[10px] opacity-90">app.py</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-2">
            <div className="text-center">
              <Brain size={16} className="mx-auto mb-0.5" />
              <h3 className="font-bold text-[10px]">Chatbot Smart</h3>
              <p className="text-[10px] opacity-90">chatbot.py</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-2">
            <div className="text-center">
              <Search size={16} className="mx-auto mb-0.5" />
              <h3 className="font-bold text-[10px]">Système RAG</h3>
              <p className="text-[10px] opacity-90">rag_system.py</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg p-2">
        <h3 className="font-bold text-gray-800 text-center mb-2 text-xs">🔄 Flux de Données</h3>
        <div className="flex items-center justify-center gap-1 text-[10px]">
          <div className="text-center">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center mb-0.5">
              <span>👤</span>
            </div>
            <span>Utilisateur</span>
          </div>
          <div className="text-green-600">→</div>
          <div className="text-center">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center mb-0.5">
              <Monitor size={10} />
            </div>
            <span>Streamlit</span>
          </div>
          <div className="text-green-600">→</div>
          <div className="text-center">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center mb-0.5">
              <Brain size={10} />
            </div>
            <span>Chatbot</span>
          </div>
          <div className="text-green-600">→</div>
          <div className="text-center">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center mb-0.5">
              <Search size={10} />
            </div>
            <span>RAG</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slide5_RAG() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        📚 Système RAG FAISS
      </h1>

      <div className="bg-green-50 rounded-lg p-2.5 mb-3 border-l-2 border-green-500">
        <h3 className="font-bold text-green-700 text-xs mb-1.5">RAG = Retrieval Augmented Generation</h3>
        <p className="text-gray-800 text-[10px]">
          Recherche sémantique + génération de texte pour des réponses précises.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1.5 mb-3">
        {[
          { icon: '🔍', title: 'Recherche' },
          { icon: '➕', title: 'Augmentation' },
          { icon: '✨', title: 'Génération' }
        ].map((step, index) => (
          <div key={index} className="bg-white rounded p-2 text-center border">
            <div className="text-xl mb-1">{step.icon}</div>
            <div className="font-bold text-[10px]">{step.title}</div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-2.5 text-white">
        <h3 className="font-bold text-xs mb-2">✅ Avantages FAISS</h3>
        <ul className="space-y-1.5 text-[10px]">
          {[
            'Recherche <50ms',
            'Similarité sémantique',
            '100% offline',
            'Scalable'
          ].map((item, index) => (
            <li key={index} className="flex items-center gap-1.5">
              <CheckCircle size={10} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Slide6_Chatbot() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        🤖 Chatbot Intelligent
      </h1>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-2.5 text-white text-center mb-3">
        <Brain size={20} className="mx-auto mb-1.5" />
        <h2 className="font-bold text-xs">Solution 100% Locale et Gratuite</h2>
        <p className="text-[10px] opacity-90">Llama 3.2 via Ollama</p>
      </div>

      <div className="bg-purple-50 rounded-lg p-2.5 mb-3 border-l-2 border-purple-500">
        <h3 className="font-bold text-purple-700 text-xs mb-2 flex items-center gap-1.5">
          <Cpu size={14} />
          Ollama Local - Llama 3.2
        </h3>
        <div className="space-y-2 text-[10px]">
          <div className="flex items-start gap-1.5">
            <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600 font-bold text-[10px]">✓</span>
            </div>
            <div>
              <strong>Modèle:</strong> Llama 3.2 7B
              <div className="text-gray-600 text-[9px]">Version optimisée pour conversation</div>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600 font-bold text-[10px]">✓</span>
            </div>
            <div>
              <strong>Avantage:</strong> 100% gratuit
              <div className="text-gray-600 text-[9px]">Protection des données</div>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <div className="w-5 h-5 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-purple-600 font-bold text-[10px]">⚡</span>
            </div>
            <div>
              <strong>Performance:</strong> 2-5 secondes
              <div className="text-gray-600 text-[9px]">Optimisé pour les requêtes CAN</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg p-2.5">
        <h3 className="font-bold text-gray-800 text-center mb-2 text-xs">🎯 Fonctions du Chatbot</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { icon: '💬', title: 'chat()', desc: 'Q&A général' },
            { icon: '⚔️', title: 'compare_teams()', desc: 'Comparaison' },
            { icon: '🔮', title: 'predict_match()', desc: 'Pronostics' },
            { icon: '📝', title: 'generate_summary()', desc: 'Résumés' }
          ].map((func, index) => (
            <div key={index} className="bg-white rounded p-1.5 text-center">
              <div className="text-lg mb-0.5">{func.icon}</div>
              <div className="font-bold text-[10px] text-gray-800">{func.title}</div>
              <div className="text-gray-600 text-[9px]">{func.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Ajout des informations du footer */}
      <div className="mt-3 pt-2 border-t border-gray-300">
        <div className="text-center text-[10px] text-gray-600 space-y-1">
          <div className="font-bold">🎵 Audio play active</div>
          <div className="flex justify-center gap-2">
            <span>← → Navigation</span>
            <span>␣ Slide suivante</span>
          </div>
          <div className="flex justify-center gap-2">
            <span>F Plein écran</span>
            <span>A Auto-play</span>
          </div>
          <div className="font-medium text-green-600 mt-1.5">
            Présenté par Imane EL-WARRAQI - SBI 2025
          </div>
        </div>
      </div>
    </div>
  );
}

function Slide7_Interface() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        💻 Interface Streamlit
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="bg-blue-50 rounded-lg p-2 border-l-2 border-blue-500">
          <div className="flex items-center gap-1.5 mb-2">
            <Monitor size={16} className="text-blue-600" />
            <h3 className="font-bold text-blue-700 text-xs">Design Moderne</h3>
          </div>
          <ul className="space-y-1.5 text-[10px]">
            {[
              "Gradients animés",
              "Chat intuitif",
              "Sidebar outils",
              "Design responsive"
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 mr-1.5 text-[10px]">✓</span>
                <span className="text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-green-50 rounded-lg p-2 border-l-2 border-green-500">
          <div className="flex items-center gap-1.5 mb-2">
            <Zap size={16} className="text-green-600" />
            <h3 className="font-bold text-green-700 text-xs">Fonctionnalités UX</h3>
          </div>
          <ul className="space-y-1.5 text-[10px]">
            {[
              "Questions rapides",
              "Statistiques temps réel",
              "Graphiques interactifs",
              "Effacement instantané"
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-600 mr-1.5 text-[10px]">✓</span>
                <span className="text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-2">
        <h3 className="font-bold text-gray-800 text-center mb-2 text-xs">📱 Composants</h3>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { icon: '💬', title: 'Chat' },
            { icon: '📊', title: 'Outils' },
            { icon: '📈', title: 'Stats' }
          ].map((comp, index) => (
            <div key={index} className="text-center p-1.5 bg-gray-50 rounded">
              <div className="text-lg mb-0.5">{comp.icon}</div>
              <div className="font-bold text-[10px] text-gray-800">{comp.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide8_Features() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        ⚡ Fonctionnalités
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {[
          {
            icon: '💬',
            title: 'Chat',
            color: 'blue',
            features: ["Q/R contextuelles", "Recherche automatique", "2-5 secondes"]
          },
          {
            icon: '⚔️',
            title: 'Comparer',
            color: 'purple',
            features: ["Analyse détaillée", "Historique", "Pronostics"]
          },
          {
            icon: '🔮',
            title: 'Prédire',
            color: 'green',
            features: ["Analyse forces", "Facteurs clés", "Scores probables"]
          },
          {
            icon: '📝',
            title: 'Résumer',
            color: 'orange',
            features: ["Résumé complet", "Temps forts", "Analyse tactique"]
          }
        ].map((feature, index) => (
          <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-2 border border-gray-200">
            <div className="text-xl mb-1.5">{feature.icon}</div>
            <h3 className={`font-bold text-${feature.color}-700 text-xs mb-1.5`}>{feature.title}</h3>
            <ul className="space-y-1 text-[10px]">
              {feature.features.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className={`text-${feature.color}-600 mr-1 text-[10px]`}>•</span>
                  <span className="text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Slide9_Tech() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        🛠️ Stack Technique
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-3">
        {[
          { title: "Langage", tech: "Python 3.10+", color: "blue" },
          { title: "LLM", tech: "Llama 3.2", color: "purple" },
          { title: "RAG", tech: "FAISS + JSON", color: "green" },
          { title: "Interface", tech: "Streamlit", color: "cyan" },
          { title: "Versioning", tech: "Git + GitHub", color: "orange" },
          { title: "Données", tech: "JSON", color: "pink" }
        ].map((tech, index) => (
          <div key={index} className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded p-2">
            <h3 className="text-[10px] font-bold mb-0.5">{tech.title}</h3>
            <div className="font-bold text-xs">{tech.tech}</div>
          </div>
        ))}
      </div>

      <div className="bg-gray-100 rounded-lg p-2">
        <h3 className="font-bold text-gray-800 text-center mb-2 text-xs">📦 Dépendances</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { name: "streamlit", version: "1.31.0" },
            { name: "sentence-transformers", version: "2.3.1" },
            { name: "faiss-cpu", version: "1.7.4" },
            { name: "ollama", version: "API Python" }
          ].map((dep, index) => (
            <div key={index} className="bg-white rounded p-1.5 text-center">
              <div className="font-bold text-[10px] text-gray-800 mb-0.5">{dep.name}</div>
              <div className="text-gray-600 text-[9px]">{dep.version}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide10_Results() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        📊 Résultats
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="bg-green-50 rounded-lg p-2 border-l-2 border-green-500">
          <h3 className="font-bold text-green-700 text-xs mb-2">⚡ Performance</h3>
          <div className="space-y-2">
            {[
              { label: "Temps réponse", value: "2-5s", width: 85 },
              { label: "Recherche FAISS", value: "<50ms", width: 98 },
              { label: "Précision", value: "90%+", width: 90 }
            ].map((metric, index) => (
              <div key={index}>
                <div className="flex justify-between text-[10px] mb-0.5">
                  <span>{metric.label}</span>
                  <span className="font-bold text-green-600">{metric.value}</span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-1">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-teal-500 h-1 rounded-full" 
                    style={{width: `${metric.width}%`}}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-2 border-l-2 border-blue-500">
          <h3 className="font-bold text-blue-700 text-xs mb-2">📈 Métriques</h3>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { value: "247", label: "Documents", color: "blue" },
              { value: "4", label: "Fonctions", color: "green" },
              { value: "100%", label: "Gratuit", color: "purple" },
              { value: "24/7", label: "Dispo", color: "orange" }
            ].map((metric, index) => (
              <div key={index} className="bg-white rounded p-1.5 text-center">
                <div className="text-sm font-bold text-blue-600">{metric.value}</div>
                <div className="text-[10px] text-gray-700">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-2.5 text-white">
        <h3 className="font-bold text-center mb-2 text-xs">✨ Points Forts</h3>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { icon: '🏗️', title: "Architecture" },
            { icon: '⚡', title: "Performance" },
            { icon: '🎨', title: "UX" }
          ].map((point, index) => (
            <div key={index} className="text-center">
              <div className="text-lg mb-0.5">{point.icon}</div>
              <div className="text-[10px] font-bold">{point.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide11_Conclusion() {
  return (
    <div>
      <h1 className="text-base font-bold text-center mb-3 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
        🚀 Conclusion
      </h1>

      <div className="bg-green-50 rounded-lg p-2 mb-2.5 border-l-2 border-green-500">
        <h3 className="font-bold text-green-700 text-xs mb-1.5">✅ Objectifs Atteints</h3>
        <ul className="space-y-1 text-[10px]">
          {[
            "Chatbot RAG fonctionnel",
            "4 fonctionnalités principales",
            "Interface moderne",
            "100% gratuit et local"
          ].map((item, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle size={10} className="text-green-600 mr-1 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="bg-orange-50 rounded-lg p-2 border-l-2 border-orange-500">
          <h3 className="font-bold text-orange-700 text-xs mb-1.5">⚠️ Limites</h3>
          <ul className="space-y-1 text-[10px]">
            {["Données statiques", "Monolangue", "Dépend du CPU/GPU"].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-orange-600 mr-1 text-[10px]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-blue-50 rounded-lg p-2 border-l-2 border-blue-500">
          <h3 className="font-bold text-blue-700 text-xs mb-1.5">🔮 Futur</h3>
          <ul className="space-y-1 text-[10px]">
            {["API temps réel", "Multilingue", "Analyse sentiment"].map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 mr-1 text-[10px]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-3 text-white text-center">
        <h2 className="text-sm font-bold mb-1.5">Merci !</h2>
        <p className="text-xs opacity-90 mb-1.5">Assistant CAN 2025 - RAG Chatbot</p>
        <div className="text-[10px] opacity-80">
          <p>Imane EL-WARRAQI</p>
          <p>Projet SBI - Janvier 2025</p>
        </div>
      </div>
    </div>
  );
}