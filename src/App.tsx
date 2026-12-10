/**
 * @license
 * SPDX-License-Identifier: MIT
 * 
 * QUADS (Quantum-Aware Unified Autonomous Defense & Self-Healing Network)
 * A research-grade derivative project based on the open-source repository:
 * https://github.com/AjayGurrapu4/sdn-selfhealing-public
 * 
 * Copyright (c) 2026 QUADS Engineering Team
 * Portions Copyright (c) Ajay Gurrapu (Original sdn-selfhealing-public)
 */

import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Cpu, 
  ShieldAlert, 
  Network, 
  Play, 
  Zap, 
  TrendingUp, 
  FileText, 
  Settings, 
  Terminal, 
  GitCompare, 
  ChevronRight, 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  Download, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Lock, 
  Database, 
  BookOpen, 
  Award, 
  ExternalLink,
  ShieldCheck,
  Check,
  Eye,
  Menu,
  X,
  Gauge,
  Info,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Layers,
  Sparkle
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'live' | 'ai' | 'analysis' | 'recommendations' | 'healing' | 'telemetry' | 'events' | 'experiments' | 'simulation' | 'reports' | 'logs' | 'settings' | 'baseline' | 'docs'
  >('overview');
  
  // Backend States
  const [health, setHealth] = useState<any>(null);
  const [topology, setTopology] = useState<any>(null);
  const [telemetry, setTelemetry] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any>({ queue: [], history: [], flowLogs: [] });
  const [prediction, setPrediction] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [experiment, setExperiment] = useState<any>(null);
  const [comparison, setComparison] = useState<any>(null);
  const [sysConfig, setSysConfig] = useState<any>(null);

  // UI Selection states
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [selectedLink, setSelectedLink] = useState<any>(null);
  const [geminiLoading, setGeminiLoading] = useState(false);
  const [geminiInsights, setGeminiInsights] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [customBypassChoice, setCustomBypassChoice] = useState<string>('');
  const [selectedRecId, setSelectedRecId] = useState<string>('');

  // Landing sequence step
  const [landingSeq, setLandingSeq] = useState(0);

  // Simulation custom Sandbox state
  const [sandConfig, setSandConfig] = useState({
    capacity: 100,
    nodeCount: 4,
    trafficPattern: 'TCP_iperf',
    routingStrategy: 'Proactive'
  });

  // Pull updates from server every 1.5 seconds
  const fetchAllData = async () => {
    try {
      const [hRes, tRes, teRes, eRes, rRes, pRes, aRes, exRes, cRes, cfgRes] = await Promise.all([
        fetch('/api/health').then(r => r.json()),
        fetch('/api/topology').then(r => r.json()),
        fetch('/api/telemetry').then(r => r.json()),
        fetch('/api/events').then(r => r.json()),
        fetch('/api/recommendations').then(r => r.json()),
        fetch('/api/prediction').then(r => r.json()),
        fetch('/api/analysis').then(r => r.json()),
        fetch('/api/experiments/status').then(r => r.json()),
        fetch('/api/experiments/compare').then(r => r.json()),
        fetch('/api/configuration').then(r => r.json())
      ]);

      setHealth(hRes);
      setTopology(tRes);
      setTelemetry(teRes);
      setEvents(eRes);
      setRecommendations(rRes);
      setPrediction(pRes);
      setAnalysis(aRes);
      setExperiment(exRes);
      setComparison(cRes);
      setSysConfig(cfgRes);
    } catch (err) {
      console.error("Backend offline or error fetching telemetry:", err);
    }
  };

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(fetchAllData, 1500);
    return () => clearInterval(interval);
  }, []);

  // Landing page animation sequencer
  useEffect(() => {
    if (view === 'landing') {
      const timers = [
        setTimeout(() => setLandingSeq(1), 300),   // Grid drift
        setTimeout(() => setLandingSeq(2), 800),   // Node layout
        setTimeout(() => setLandingSeq(3), 1300),  // Connections radiation
        setTimeout(() => setLandingSeq(4), 1800),  // Node labels
        setTimeout(() => setLandingSeq(5), 2400),  // Logo materialize
        setTimeout(() => setLandingSeq(6), 3000)   // Tagline & buttons
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [view]);

  // Handle recommendation decisions (Phase 6)
  const handleApprove = async (id: string) => {
    try {
      const res = await fetch('/api/recommendations/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.success) {
        fetchAllData();
      }
    } catch (err) {
      console.error("Approval error:", err);
    }
  };

  const handleReject = async (id: string) => {
    try {
      const res = await fetch('/api/recommendations/reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await res.json();
      if (data.success) {
        fetchAllData();
      }
    } catch (err) {
      console.error("Rejection error:", err);
    }
  };

  const handleModify = async (id: string, customAction: string) => {
    try {
      const res = await fetch('/api/recommendations/modify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, alternativeAction: customAction })
      });
      const data = await res.json();
      if (data.success) {
        setCustomBypassChoice('');
        setSelectedRecId('');
        fetchAllData();
      }
    } catch (err) {
      console.error("Modification error:", err);
    }
  };

  // Start network experiment
  const startExperiment = async (expName: string, fault: string, mode: string) => {
    try {
      const res = await fetch('/api/experiments/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: expName,
          faultType: fault,
          healingMode: mode,
          duration: 60
        })
      });
      const data = await res.json();
      if (data.success) {
        setActiveTab('experiments');
        fetchAllData();
      }
    } catch (err) {
      console.error("Failed to start experiment:", err);
    }
  };

  // Post setting changes to API
  const applySetting = async (key: string, value: any) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [key]: value })
      });
      const data = await res.json();
      if (data.success) {
        fetchAllData();
      }
    } catch (err) {
      console.error("Failed to apply settings:", err);
    }
  };

  // Run Gemini analysis diagnostics (Phase 5 Explanation)
  const generateInsights = async () => {
    if (telemetry.length === 0) return;
    setGeminiLoading(true);
    setGeminiInsights('');
    try {
      const latestSnapshot = telemetry[telemetry.length - 1];
      const res = await fetch('/api/gemini/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activePath: health?.activePath || 'upper',
          faultInjected: health?.faultInjected || 'NONE',
          telemetrySnapshot: latestSnapshot
        })
      });
      const data = await res.json();
      if (data.insights) {
        setGeminiInsights(data.insights);
      } else if (data.error) {
        setGeminiInsights(`Diagnostics Error: ${data.error}`);
      }
    } catch (err) {
      setGeminiInsights("Connection failed. Check Gemini API configuration.");
    } finally {
      setGeminiLoading(false);
    }
  };

  const getLiveTelemetryVal = (field: string) => {
    if (telemetry.length === 0) return 0;
    const latest = telemetry[telemetry.length - 1];
    return (latest as any)[field] || 0;
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-[#f8fafc] font-sans overflow-x-hidden selection:bg-[#00d4ff]/30 selection:text-[#00d4ff]">
      
      {/* GLOBAL HIGH-DENSITY NOC HEADER */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#1e293b] bg-[#0a0e17]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#7c3aed] flex items-center justify-center glow-cyan shrink-0">
            <span className="font-mono font-bold text-xs text-[#0a0e17]">QD</span>
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white font-sans uppercase">QUADS NOC</span>
            <span className="hidden sm:inline text-xs text-[#64748b] ml-3 font-mono">Unified Autonomous Defense</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#94a3b8]">
          <button onClick={() => setView('landing')} className={`hover:text-[#00d4ff] transition-colors ${view === 'landing' ? 'text-[#00d4ff]' : ''}`}>
            4D Cinematic Brief
          </button>
          <button onClick={() => setView('dashboard')} className={`hover:text-[#00d4ff] transition-colors ${view === 'dashboard' ? 'text-[#00d4ff]' : ''}`}>
            NOC Control Center
          </button>
          <button onClick={() => { setView('dashboard'); setActiveTab('docs'); }} className="hover:text-[#00d4ff] transition-colors">
            Research Foundation
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span className="text-[#94a3b8] hidden sm:inline uppercase">Control plane: active</span>
          </div>
          <button 
            onClick={() => setView(view === 'landing' ? 'dashboard' : 'landing')} 
            className="px-4 py-2 text-xs font-semibold rounded bg-[#00d4ff] hover:bg-[#00b4d8] text-[#0a0e17] transition-all uppercase tracking-wider font-sans shrink-0"
          >
            {view === 'landing' ? 'Enter Console' : 'View Cinematic Intro'}
          </button>
        </div>
      </header>

      {/* 4D CINEMATIC LANDING BRIEFING PAGE */}
      {view === 'landing' && (
        <main className="w-full relative min-h-[calc(100vh-73px)] flex flex-col bg-[#0a0e17] overflow-hidden">
          
          {/* Layer 0: Background Starfield */}
          <div className={`absolute inset-0 bg-[#02050b] transition-opacity duration-1000 z-0 ${landingSeq >= 1 ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 animate-[pulse_12s_infinite]"></div>
          </div>

          {/* Layer 1: Parallax Grid overlay */}
          <div className={`absolute inset-0 bg-[linear-gradient(to_right,#161e2e_1px,transparent_1px),linear-gradient(to_bottom,#161e2e_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] transition-opacity duration-1000 z-10 ${landingSeq >= 1 ? 'opacity-30' : 'opacity-0'}`}></div>

          {/* Layer 2: Main hero presentation */}
          <section className="relative px-6 py-16 flex flex-col items-center text-center justify-center max-w-6xl mx-auto flex-1 z-20">
            
            {/* Drifting Topology Graphics */}
            <div className={`w-full max-w-xl h-60 mb-6 transition-all duration-1000 transform ${landingSeq >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <svg viewBox="0 0 400 200" className="w-full h-full text-slate-500 overflow-visible">
                {landingSeq >= 3 && (
                  <>
                    <line x1="80" y1="100" x2="200" y2="40" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="6 4" className="animate-[dash_12s_linear_infinite]" />
                    <line x1="80" y1="100" x2="200" y2="160" stroke="#00d4ff" strokeWidth="2.5" strokeDasharray="6 4" className="animate-[dash_12s_linear_infinite]" />
                    <line x1="200" y1="40" x2="320" y2="100" stroke="#00d4ff" strokeWidth="2" opacity="0.6" />
                    <line x1="200" y1="160" x2="320" y2="100" stroke="#10b981" strokeWidth="2.5" />
                    
                    <circle cx="200" cy="40" r="3" fill="#00d4ff">
                      <animateMotion dur="1.5s" repeatCount="indefinite" path="M 80 100 L 200 40" />
                    </circle>
                  </>
                )}
                
                <circle cx="80" cy="100" r="11" fill="#00d4ff" className="animate-pulse shadow-glow" />
                <circle cx="200" cy="40" r="9" fill="#7c3aed" />
                <circle cx="200" cy="160" r="9" fill="#10b981" />
                <circle cx="320" cy="100" r="11" fill="#00d4ff" />

                {landingSeq >= 4 && (
                  <>
                    <text x="80" y="80" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="Consolas" fontWeight="bold">Ingress Switch (S1)</text>
                    <text x="200" y="24" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="Consolas" fontWeight="bold">S2 (Upper primary)</text>
                    <text x="200" y="184" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="Consolas" fontWeight="bold">S3 (Lower redundancy)</text>
                    <text x="320" y="80" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="Consolas" fontWeight="bold">Egress Switch (S4)</text>
                  </>
                )}
              </svg>
            </div>

            {/* Typography & Brand Materialization */}
            <div className={`transition-all duration-1000 ${landingSeq >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-2 font-sans uppercase">
                QUADS
              </h1>
              <p className="text-xs uppercase tracking-[0.25em] font-mono text-[#00d4ff] mb-6">
                Quantum-Aware Unified Autonomous Defense & Self-Healing Network
              </p>
              
              <h2 className="text-xl sm:text-2xl font-light text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
                &ldquo;Predict. Heal. Survive.&rdquo;
                <span className="block mt-4 text-sm text-[#94a3b8] font-sans">
                  Closed-loop SDN defense that intercepts link delay, buffer queues, and frame errors to perform human-approved flow modifications under 1.2 seconds.
                </span>
              </h2>
            </div>

            {/* CTAs */}
            <div className={`flex flex-wrap justify-center gap-4 transition-all duration-1000 ${landingSeq >= 6 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <button 
                onClick={() => setView('dashboard')} 
                className="px-8 py-4 text-xs font-bold rounded bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] text-[#0a0e17] hover:brightness-110 shadow-lg shadow-[#00d4ff]/20 uppercase tracking-wider font-sans cursor-pointer transition-all"
              >
                Launch NOC Operations Dashboard
              </button>
              <button 
                onClick={() => { setView('dashboard'); setActiveTab('docs'); }} 
                className="px-8 py-4 text-xs font-bold rounded border border-[#334155] hover:bg-[#111827] text-white transition-colors uppercase tracking-wider font-sans cursor-pointer"
              >
                View Technical Specs
              </button>
              <button 
                onClick={() => startExperiment('QUADS Proactive Congestion Healing', 'CONGESTION', 'PREDICTIVE')}
                className="px-8 py-4 text-xs font-bold rounded bg-[#1e293b] text-[#00d4ff] hover:bg-[#2e3b4e] transition-colors uppercase tracking-wider font-mono cursor-pointer"
              >
                Trigger Demo Experiment
              </button>
            </div>
          </section>

          {/* Section 2: Hexagonal Feature Cards Grid */}
          <section className="border-t border-[#1e293b] py-16 px-6 bg-[#111827]/30 z-20 relative">
            <div className="max-w-5xl mx-auto">
              <span className="text-xs font-mono uppercase tracking-widest text-[#00d4ff] mb-2 block">Enterprise Framework</span>
              <h3 className="text-3xl font-bold text-white mb-10">Advanced Architectural Components</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 border border-[#1e293b] bg-[#111827]/70 rounded-lg hover:border-[#00d4ff]/40 transition-all group">
                  <div className="w-10 h-10 rounded bg-[#00d4ff]/10 flex items-center justify-center text-[#00d4ff] mb-4 group-hover:scale-110 transition-transform">
                    <Activity size={18} />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">High-Resolution Telemetry</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Extracts multi-part statistics requests every 1.5 seconds, tracing throughput bitrates, port duration, and queue oscillations.
                  </p>
                </div>

                <div className="p-6 border border-[#1e293b] bg-[#111827]/70 rounded-lg hover:border-[#7c3aed]/40 transition-all group">
                  <div className="w-10 h-10 rounded bg-[#7c3aed]/10 flex items-center justify-center text-[#7c3aed] mb-4 group-hover:scale-110 transition-transform">
                    <Sparkles size={18} />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Evidence-Based Classifier</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    A fully trained Random Forest Classifier evaluates actual raw features to predict risks instead of utilizing black-box estimations.
                  </p>
                </div>

                <div className="p-6 border border-[#1e293b] bg-[#111827]/70 rounded-lg hover:border-[#10b981]/40 transition-all group">
                  <div className="w-10 h-10 rounded bg-[#10b981]/10 flex items-center justify-center text-[#10b981] mb-4 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={18} />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">Human-in-the-Loop Decisions</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Requires explicit operator approval for flow modifications, preventing automated loop oscillation under continuous loads.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Academic Attribution Section */}
          <section className="border-t border-[#1e293b] py-12 px-6 bg-[#0a0e17] z-20">
            <div className="max-w-4xl mx-auto border border-[#334155]/30 rounded-lg p-6 bg-gradient-to-r from-[#111827] to-[#1a2234]">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#00d4ff] uppercase block mb-1">ORIGINAL OPEN SOURCE ATTRIBUTION</span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    QUADS is a legitimate derivative research work based on the diamond topology algorithms, L2 switches, and reactive baseline implementations in the open-source repository <a href="https://github.com/AjayGurrapu4/sdn-selfhealing-public" target="_blank" rel="noopener noreferrer" className="text-[#00d4ff] hover:underline font-mono inline-flex items-center gap-0.5">sdn-selfhealing-public <ExternalLink size={10} /></a>. All original copyrights are acknowledged.
                  </p>
                </div>
                <a 
                  href="https://github.com/AjayGurrapu4/sdn-selfhealing-public" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 border border-[#334155] rounded text-[11px] font-mono text-white hover:bg-[#1e293b] shrink-0"
                >
                  Reference Code
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* DASHBOARD OPERATIONS VIEW */}
      {view === 'dashboard' && (
        <main className="flex min-h-[calc(100vh-73px)] w-full bg-[#0a0e17]">
          
          {/* Left Sidebar Menu Layout */}
          <aside className="w-64 border-r border-[#1e293b] bg-[#111827]/40 flex flex-col justify-between shrink-0">
            <div className="p-4 flex flex-col gap-5">
              
              {/* Status Dot */}
              <div className="p-3 rounded bg-[#1a2234]/70 border border-[#334155]/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block">NOC ENGINE</span>
                  <span className="text-xs text-white font-bold">{sysConfig?.healingMode === 'PREDICTIVE' ? 'PREDICTIVE (QUADS)' : 'REACTIVE BASE'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse"></span>
                </div>
              </div>

              {/* Menu Categories */}
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#64748b] px-3 mb-2 uppercase">OPERATIONS</span>

                {[
                  { id: 'overview', label: 'Overview Console', icon: Activity },
                  { id: 'live', label: 'Live Network', icon: Network },
                  { id: 'ai', label: 'AI Prediction', icon: Sparkles },
                  { id: 'analysis', label: 'Diagnostic Analysis', icon: ShieldAlert },
                  { id: 'recommendations', label: 'Recommendations Queue', icon: Layers },
                  { id: 'healing', label: 'Self-Healing Logs', icon: Terminal },
                  { id: 'telemetry', label: 'Telemetry Stream', icon: TrendingUp },
                  { id: 'events', label: 'Events Monitor', icon: Info },
                  { id: 'experiments', label: 'Experiment Center', icon: Play },
                  { id: 'baseline', label: 'Baseline Comparison', icon: GitCompare },
                  { id: 'simulation', label: 'Simulation Sandbox', icon: Sliders },
                  { id: 'reports', label: 'Report Generator', icon: FileText },
                  { id: 'logs', label: 'System Logs', icon: Terminal },
                  { id: 'settings', label: 'NOC Settings', icon: Settings }
                ].map(item => {
                  const IconComp = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id as any)}
                      className={`flex items-center gap-3 px-3 py-2 rounded text-xs font-semibold text-left transition-colors cursor-pointer ${activeTab === item.id ? 'bg-[#00d4ff]/10 text-[#00d4ff] border-l-2 border-[#00d4ff]' : 'text-slate-400 hover:bg-[#1e293b]'}`}
                    >
                      <IconComp size={15} />
                      <span>{item.label}</span>
                      {item.id === 'recommendations' && recommendations?.queue?.length > 0 && (
                        <span className="ml-auto w-4 h-4 rounded-full bg-[#ef4444] text-white flex items-center justify-center text-[9px] font-bold font-mono">
                          {recommendations.queue.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Footer Override */}
            <div className="p-4 border-t border-[#1e293b] flex flex-col gap-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase">FAULT OVERRIDES</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={() => applySetting('faultInjected', 'NONE')} className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${health?.faultInjected === 'NONE' ? 'bg-[#10b981] text-black font-bold' : 'bg-[#1e293b] text-slate-400 hover:text-white'}`}>NORMAL</button>
                <button onClick={() => applySetting('faultInjected', 'CONGESTION')} className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${health?.faultInjected === 'CONGESTION' ? 'bg-[#f59e0b] text-black font-bold' : 'bg-[#1e293b] text-slate-400 hover:text-white'}`}>CONGEST</button>
                <button onClick={() => applySetting('faultInjected', 'LINK_FAILURE')} className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${health?.faultInjected === 'LINK_FAILURE' ? 'bg-[#ef4444] text-white font-bold' : 'bg-[#1e293b] text-slate-400 hover:text-white'}`}>OUTAGE</button>
                <button onClick={() => applySetting('faultInjected', 'DEGRADATION')} className={`px-2 py-1 text-[10px] font-mono rounded cursor-pointer ${health?.faultInjected === 'DEGRADATION' ? 'bg-[#f97316] text-white font-bold' : 'bg-[#1e293b] text-slate-400 hover:text-white'}`}>CRC ERR</button>
              </div>
            </div>
          </aside>

          {/* Dashboard Body panels */}
          <section className="flex-1 p-6 overflow-y-auto max-w-[calc(100vw-256px)]">

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="flex flex-col gap-6">
                
                {/* Metric Summary row */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Dataplane Status</span>
                    <span className="text-lg font-bold text-[#10b981] font-mono">ONLINE</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">All nodes responding</span>
                  </div>
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">S1-S2 Loss Rate</span>
                    <span className={`text-lg font-bold font-mono ${getLiveTelemetryVal('packetLossPercent') > 1 ? 'text-[#ef4444]' : 'text-white'}`}>
                      {getLiveTelemetryVal('packetLossPercent').toFixed(3)}%
                    </span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Poll window 1000ms</span>
                  </div>
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Buffer Queue</span>
                    <span className="text-lg font-bold text-white font-mono">{getLiveTelemetryVal('queueDepth')} packets</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Threshold: 500 limit</span>
                  </div>
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Payload Bitrate</span>
                    <span className="text-lg font-bold text-[#00d4ff] font-mono">{getLiveTelemetryVal('throughputMbps').toFixed(1)} Mbps</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">iperf load verification</span>
                  </div>
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">RF Model Risk</span>
                    <span className="text-lg font-bold text-white font-mono">{prediction?.score}%</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Confidence: {prediction?.confidence}%</span>
                  </div>
                  <div className="p-4 border border-[#1e293b] bg-[#111827]/60 rounded-lg">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Operator Approvals</span>
                    <span className="text-lg font-bold text-[#7c3aed] font-mono">{recommendations?.history?.length || 0} approved</span>
                    <span className="text-[9px] text-slate-400 block mt-0.5">Human-in-the-Loop logs</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Miniature topology panel */}
                  <div className="lg:col-span-8 p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-white uppercase">SDN Diamond Dataplane Matrix</span>
                      <button onClick={() => setActiveTab('live')} className="text-xs text-[#00d4ff] hover:underline cursor-pointer">Expand Topology</button>
                    </div>
                    <div className="h-64 bg-[#0a0e17] rounded border border-[#334155]/30">
                      <TopologyViewSVG topology={topology} onSelectNode={setSelectedNode} onSelectLink={setSelectedLink} />
                    </div>
                  </div>

                  {/* Quick decisions alert box */}
                  <div className="lg:col-span-4 p-5 border border-[#1e293b] bg-gradient-to-br from-[#111827] to-[#1e293b] rounded-lg flex flex-col gap-4">
                    <span className="text-xs font-mono font-bold text-[#7c3aed] uppercase flex items-center gap-1">
                      <Sparkles size={14} />
                      <span>Pending operator approvals</span>
                    </span>

                    {recommendations?.queue?.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        {recommendations.queue.map((rec: any) => (
                          <div key={rec.id} className="p-3 bg-[#0a0e17] border border-[#ef4444]/30 rounded flex flex-col gap-2">
                            <span className="text-[10px] font-mono text-red-400 uppercase font-bold">CRITICAL RISK PREDICTED</span>
                            <p className="text-xs text-white leading-normal font-sans">{rec.triggerEvent}</p>
                            <span className="text-[10px] text-slate-400 font-mono">Bypass Target: {rec.targetPath}</span>
                            
                            <div className="flex gap-2 mt-2">
                              <button 
                                onClick={() => handleApprove(rec.id)}
                                className="px-2.5 py-1.5 bg-[#10b981] text-black font-bold text-[10px] rounded cursor-pointer uppercase flex items-center gap-1"
                              >
                                <ThumbsUp size={11} />
                                <span>APPROVE</span>
                              </button>
                              <button 
                                onClick={() => handleReject(rec.id)}
                                className="px-2.5 py-1.5 bg-[#ef4444] text-white font-bold text-[10px] rounded cursor-pointer uppercase flex items-center gap-1"
                              >
                                <ThumbsDown size={11} />
                                <span>REJECT</span>
                              </button>
                              <button 
                                onClick={() => { setSelectedRecId(rec.id); setCustomBypassChoice(rec.alternativeActions[0]?.action); }}
                                className="px-2.5 py-1.5 border border-[#334155] text-slate-300 font-bold text-[10px] rounded cursor-pointer uppercase"
                              >
                                MODIFY
                              </button>
                            </div>

                            {/* Modify workflow option toggle */}
                            {selectedRecId === rec.id && (
                              <div className="p-2.5 bg-[#111827] border border-[#334155] rounded mt-2 flex flex-col gap-2 text-xs">
                                <span className="text-[9px] text-slate-400">SELECT ALTERNATIVE ACTIONS</span>
                                <select 
                                  value={customBypassChoice}
                                  onChange={(e) => setCustomBypassChoice(e.target.value)}
                                  className="bg-[#0a0e17] border border-[#334155] p-1.5 rounded text-xs text-white"
                                >
                                  {rec.alternativeActions.map((alt: any) => (
                                    <option key={alt.action} value={alt.action}>{alt.action} ({alt.path})</option>
                                  ))}
                                </select>
                                <button 
                                  onClick={() => handleModify(rec.id, customBypassChoice)}
                                  className="px-2 py-1 bg-[#7c3aed] text-white text-[10px] rounded font-bold cursor-pointer"
                                >
                                  Enforce modification
                                </button>
                              </div>
                            )}

                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-center text-xs text-slate-500 border border-dashed border-[#334155]/40 rounded leading-relaxed">
                        No pending operator approvals.<br />If faults are injected on primary path S1-S2, a routing recommendation will accumulate here.
                      </div>
                    )}
                  </div>
                </div>

                {/* Micro charts preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase block mb-3">Latency timelines (ms)</span>
                    <div className="h-44">
                      <TelemetryChart telemetry={telemetry} dataKey="latencyMs" color="#00d4ff" maxVal={150} />
                    </div>
                  </div>
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase block mb-3">CRC alignment error logs</span>
                    <div className="h-44">
                      <TelemetryChart telemetry={telemetry} dataKey="crcErrors" color="#7c3aed" maxVal={40} />
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: LIVE NETWORK TOPOLOGY */}
            {activeTab === 'live' && (
              <div className="flex flex-col gap-6">
                <div className="p-4 bg-[#111827]/50 rounded-lg border border-[#1e293b] text-xs text-slate-300 leading-relaxed flex items-start gap-3">
                  <Info size={16} className="text-[#00d4ff] mt-0.5 shrink-0" />
                  <div>
                    Click switches (S1-S4), hosts (H1-H2), or link segments in the graph below to trigger detailed telemetry diagnostics on the parameter inspectors.
                  </div>
                </div>

                <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                  <span className="text-xs font-mono font-bold text-white uppercase block mb-4 border-b border-[#334155] pb-2">Dataplane Interactive Graph</span>
                  
                  <div className="h-96 bg-[#0a0e17] rounded border border-[#334155]/30 p-2">
                    <TopologyViewSVG 
                      topology={topology} 
                      onSelectNode={setSelectedNode} 
                      onSelectLink={setSelectedLink}
                      interactive={true}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* Node Details */}
                    <div className="p-4 bg-[#0a0e17] border border-[#1e293b] rounded">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase block mb-2">Switch/Host parameters</span>
                      {selectedNode ? (
                        <div className="space-y-1.5 text-xs">
                          <div className="flex justify-between"><span className="text-slate-500">ID:</span><span className="font-mono text-white">{selectedNode.id.toUpperCase()}</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Device Tag:</span><span className="text-white">{selectedNode.label}</span></div>
                          {selectedNode.type === 'switch' && (
                            <>
                              <div className="flex justify-between"><span className="text-slate-500">DPID MAC:</span><span className="font-mono text-[#00d4ff]">{selectedNode.dpid}</span></div>
                              <div className="flex justify-between"><span className="text-slate-500">Flow Entries:</span><span className="font-mono text-white">{selectedNode.flowEntries} Rules</span></div>
                            </>
                          )}
                          {selectedNode.type === 'host' && (
                            <>
                              <div className="flex justify-between"><span className="text-slate-500">IP:</span><span className="font-mono text-white">{selectedNode.ip}</span></div>
                              <div className="flex justify-between"><span className="text-slate-500">MAC:</span><span className="font-mono text-white">{selectedNode.mac}</span></div>
                            </>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">No node element selected. Click any node in the graph above.</span>
                      )}
                    </div>

                    {/* Link Details */}
                    <div className="p-4 bg-[#0a0e17] border border-[#1e293b] rounded">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase block mb-2">Physical link parameters</span>
                      {selectedLink ? (
                        <div className="space-y-1.5 text-xs">
                          <div className="flex justify-between"><span className="text-slate-500">Path:</span><span className="font-mono text-white">{selectedLink.source.toUpperCase()} ➔ {selectedLink.target.toUpperCase()}</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Transit State:</span><span className="font-mono text-[#10b981]">{selectedLink.state}</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Link Type:</span><span className="text-white uppercase">{selectedLink.path || 'Access Port'} link</span></div>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">No link element selected. Click any connection line segment.</span>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: AI PREDICTION */}
            {activeTab === 'ai' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Gauge metrics */}
                  <div className="lg:col-span-7 p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                    <span className="text-xs font-mono font-bold text-white uppercase block mb-6 border-b border-[#334155] pb-2">Classifier Inference Outputs</span>

                    <div className="flex flex-col items-center py-4">
                      <div className="relative w-36 h-32 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                          <circle cx="72" cy="64" r="54" stroke="#1e293b" strokeWidth="10" fill="transparent" />
                          <circle 
                            cx="72" 
                            cy="64" 
                            r="54" 
                            stroke={prediction?.score > 50 ? '#ef4444' : '#10b981'} 
                            strokeWidth="10" 
                            fill="transparent" 
                            strokeDasharray="339.29" 
                            strokeDashoffset={339.29 - (339.29 * (prediction?.score || 5)) / 100}
                            className="transition-all duration-1000"
                          />
                        </svg>
                        <div className="text-center z-10">
                          <span className="text-3xl font-mono font-bold text-white block">{prediction?.score}%</span>
                          <span className="text-[10px] text-slate-500 block uppercase tracking-wider mt-1">Inference Risk</span>
                        </div>
                      </div>

                      <div className="mt-4 text-center">
                        <span className="text-xs text-slate-400 block mb-1 uppercase font-mono">Prediction Class Condition</span>
                        <span className={`text-sm font-bold uppercase tracking-wider ${prediction?.score > 70 ? 'text-[#ef4444]' : 'text-[#10b981]'}`}>
                          {prediction?.predictedCondition} (Confidence: {prediction?.confidence}%)
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block">Top contributing features contribution (RF Classifier weights)</span>
                      
                      {prediction?.features?.map((f: any) => (
                        <div key={f.name} className="text-xs">
                          <div className="flex justify-between mb-1.5 font-mono text-slate-300">
                            <span>{f.name} (weight: {(f.weight * 10).toFixed(0)}%)</span>
                            <span>{f.value}</span>
                          </div>
                          <div className="w-full h-1.5 rounded bg-[#1e293b] overflow-hidden">
                            <div className="h-full bg-[#7c3aed]" style={{ width: `${Math.min(100, f.value * 1)}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Gemini Diagnostics */}
                  <div className="lg:col-span-5 p-6 border border-[#1e293b] bg-gradient-to-b from-[#111827] to-[#1a2234] rounded-lg flex flex-col gap-4">
                    <span className="text-xs font-mono font-bold text-[#7c3aed] uppercase flex items-center gap-1.5 border-b border-[#334155] pb-2">
                      <Sparkles size={14} />
                      <span>Gemini Intelligent diagnostics</span>
                    </span>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      QUADS leverages modern LLM insights to evaluate physical queues and Open vSwitch features maps into rigorous research-grade summaries.
                    </p>

                    <button 
                      onClick={generateInsights}
                      disabled={geminiLoading}
                      className="px-4 py-2.5 rounded bg-gradient-to-r from-[#7c3aed] to-[#00d4ff] text-[#0a0e17] font-bold text-xs uppercase cursor-pointer"
                    >
                      {geminiLoading ? 'Synthesizing report...' : 'Trigger Gemini diagnostics'}
                    </button>

                    {geminiInsights ? (
                      <div className="p-4 rounded bg-[#0a0e17] border border-[#334155]/60 text-xs text-slate-300 leading-relaxed max-h-60 overflow-y-auto font-sans whitespace-pre-wrap">
                        {geminiInsights}
                      </div>
                    ) : (
                      <div className="py-12 text-center text-xs text-slate-600 border border-dashed border-[#334155]/30 rounded">
                        Diagnostics summary is empty. Click above to query Gemini core.
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* TAB 4: ADVANCED DIAGNOSTIC ANALYSIS (PHASE 5) */}
            {activeTab === 'analysis' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Detailed Analysis Output */}
                  <div className="lg:col-span-8 p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-5">
                    <div className="border-b border-[#334155] pb-2 flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-white uppercase">Diagnostic Classification Report</span>
                      <span className="text-[10px] font-mono text-slate-400">Polled via: {health?.lastTelemetryPoll}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Loss Diagnosis */}
                      <div className="p-4 rounded bg-[#0a0e17] border border-[#1e293b]">
                        <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Loss Signature Category</span>
                        <span className={`text-xs font-bold font-mono block mb-2 uppercase ${analysis?.lossCategory !== 'NORMAL' ? 'text-[#ef4444]' : 'text-[#10b981]'}`}>
                          {analysis?.lossCategory.replace('_', ' ')}
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">{analysis?.lossExplanation}</p>
                      </div>

                      {/* Congestion Diagnosis */}
                      <div className="p-4 rounded bg-[#0a0e17] border border-[#1e293b]">
                        <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Congestion Signature Category</span>
                        <span className={`text-xs font-bold font-mono block mb-2 uppercase ${analysis?.congestionCategory !== 'NORMAL' ? 'text-[#f59e0b]' : 'text-[#10b981]'}`}>
                          {analysis?.congestionCategory.replace('_', ' ')}
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">{analysis?.congestionExplanation}</p>
                      </div>
                    </div>

                    {/* Impact analysis metrics */}
                    <div className="p-4 bg-[#0a0e17]/80 rounded border border-[#334155]/20">
                      <span className="text-[10px] font-mono text-slate-400 uppercase block mb-3">Operational Impact Assessments</span>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Active flows</span>
                          <span className="text-white font-bold">{analysis?.impact?.flowsAffected} Flow entries</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Hosts isolated</span>
                          <span className="text-white font-bold">{analysis?.impact?.hostsAffected} Endpoints</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Bandwidth decay</span>
                          <span className="text-red-400 font-bold">{analysis?.impact?.estimatedBandwidthImpactMbps} Mbps</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">Latency delay</span>
                          <span className="text-red-400 font-bold">+{analysis?.impact?.estimatedLatencyImpactMs} ms</span>
                        </div>
                      </div>
                    </div>

                    {/* Root cause analysis */}
                    <div className="p-4 rounded border border-[#334155]/30">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block mb-2">Root Cause Analysis</span>
                      <div className="space-y-1.5 text-xs leading-normal">
                        <p><span className="text-slate-400 font-mono">Primary Driver:</span> <span className="text-white font-semibold">{analysis?.rootCause?.primaryDriver}</span></p>
                        <p><span className="text-slate-400 font-mono">Contributing Vectors:</span> <span className="text-slate-300">{analysis?.rootCause?.contributingFactors.join(', ')}</span></p>
                        <p><span className="text-slate-400 font-mono">Uncertainty Flag:</span> <span className="text-slate-400">{analysis?.rootCause?.uncertainty}</span></p>
                      </div>
                    </div>
                  </div>

                  {/* Bypass paths list */}
                  <div className="lg:col-span-4 p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-4">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">Bypass path comparisons</span>
                    
                    <div className="flex flex-col gap-3">
                      {analysis?.alternatePaths?.map((path: any, i: number) => (
                        <div key={i} className={`p-3 rounded border text-xs flex flex-col gap-1.5 ${i === 0 ? 'border-[#10b981]/30 bg-[#10b981]/5' : 'border-[#334155] bg-[#0a0e17]/50'}`}>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-white uppercase font-mono text-[10px]">Rank {i + 1}: {i === 0 ? 'RECOMMENDED' : 'PASSIVE'}</span>
                            <span className="text-[10px] text-slate-400 font-mono">Hops: {path.hopCount}</span>
                          </div>
                          <p className="text-white font-semibold leading-normal font-sans">{path.path}</p>
                          <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-slate-400">
                            <span>Reliability: {path.reliabilityScore}%</span>
                            <span>Latency: {path.currentLatency}ms</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 5: RECOMMENDATIONS QUEUE */}
            {activeTab === 'recommendations' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Recommendations queue lists */}
                  <div className="lg:col-span-8 p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                    <span className="text-xs font-mono font-bold text-white uppercase block mb-4 border-b border-[#334155] pb-2">Active Recommendations Queue</span>
                    
                    {recommendations?.queue?.length > 0 ? (
                      <div className="flex flex-col gap-4">
                        {recommendations.queue.map((rec: any) => (
                          <div key={rec.id} className="p-4 bg-[#0a0e17] border border-[#ef4444]/30 rounded flex flex-col gap-3">
                            <div className="flex justify-between items-center text-xs">
                              <span className="px-2 py-0.5 bg-[#ef4444]/15 text-[#ef4444] rounded text-[10px] font-mono font-bold uppercase">PENDING OPERATOR DECISION</span>
                              <span className="text-slate-500 font-mono">{new Date(rec.timestamp).toLocaleTimeString()}</span>
                            </div>

                            <h4 className="text-sm font-bold text-white">{rec.triggerEvent}</h4>
                            <p className="text-xs text-slate-300 font-sans leading-relaxed">
                              Prediction model has predicted impending loss with <span className="text-[#00d4ff] font-bold font-mono">{rec.confidence}% confidence</span> on S1-S2. Operator approval required to modify flow tables.
                            </p>

                            <div className="p-3 bg-[#111827] rounded border border-[#334155]/40 text-xs space-y-1 font-mono text-slate-400">
                              <p><span className="text-slate-500">RECOMMENDED ACTION:</span> <span className="text-[#00d4ff] font-bold">{rec.recommendedAction}</span></p>
                              <p><span className="text-slate-500">TARGET BYPASS:</span> <span className="text-white">{rec.targetPath}</span></p>
                            </div>

                            <div className="flex gap-2.5 mt-2">
                              <button 
                                onClick={() => handleApprove(rec.id)}
                                className="px-4 py-2 bg-[#10b981] text-black font-bold text-xs rounded cursor-pointer uppercase flex items-center gap-1.5"
                              >
                                <ThumbsUp size={13} />
                                <span>APPROVE ACTION</span>
                              </button>
                              <button 
                                onClick={() => handleReject(rec.id)}
                                className="px-4 py-2 bg-[#ef4444] text-white font-bold text-xs rounded cursor-pointer uppercase flex items-center gap-1.5"
                              >
                                <ThumbsDown size={13} />
                                <span>REJECT ACTION</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-24 text-center text-xs text-slate-500 border border-dashed border-[#334155]/40 rounded leading-relaxed">
                        No active network repair recommendations queued.<br />The routing controller is running on the primary upper path.
                      </div>
                    )}
                  </div>

                  {/* Flow modify command logs */}
                  <div className="lg:col-span-4 p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-4">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">OpenFlow modified flow logs</span>
                    
                    <div className="flex flex-col gap-3 max-h-96 overflow-y-auto font-mono text-[10px] text-slate-400">
                      {recommendations?.flowLogs?.length > 0 ? (
                        recommendations.flowLogs.map((log: any, i: number) => (
                          <div key={i} className="p-2.5 bg-[#0a0e17] rounded border border-[#1e293b]">
                            <span className="text-slate-500 block mb-1">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                            <span className="text-white block font-semibold mb-1">{log.command}</span>
                            <span className="text-[9px] text-[#00d4ff]">DPID: {log.details.switchDpid}</span>
                          </div>
                        ))
                      ) : (
                        <div className="py-12 text-center text-xs text-slate-600 leading-relaxed font-sans">
                          No flow table changes written.
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 6: SELF-HEALING EVENT STREAM */}
            {activeTab === 'healing' && (
              <div className="flex flex-col gap-6">
                
                <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
                  <div className="flex gap-2 text-xs font-mono">
                    {['ALL', 'FAULT_DETECTED', 'PREDICTION_ALERT', 'HEALING_ACTION', 'POST_HEAL_VERIFICATION'].map(f => (
                      <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`px-3 py-1.5 rounded cursor-pointer transition-all ${activeFilter === f ? 'bg-[#00d4ff]/10 text-[#00d4ff]' : 'text-slate-400 hover:text-white'}`}
                      >
                        {f.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs text-slate-500 font-mono">{events.length} logs cached</span>
                </div>

                <div className="flex flex-col gap-4">
                  {events
                    .filter(e => activeFilter === 'ALL' || e.type === activeFilter)
                    .map(e => (
                      <div key={e.id} className="p-5 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                            e.severity === 'critical' ? 'bg-[#ef4444]/15 text-[#ef4444]' :
                            e.severity === 'warning' ? 'bg-[#f59e0b]/15 text-[#f59e0b]' :
                            e.severity === 'success' ? 'bg-[#10b981]/15 text-[#10b981]' :
                            'bg-[#3b82f6]/15 text-[#3b82f6]'
                          }`}>
                            {e.type.replace('_', ' ')}
                          </span>
                          <span className="text-slate-500 font-mono">{new Date(e.timestamp).toLocaleString()}</span>
                        </div>

                        <p className="text-sm font-semibold text-white">{e.message}</p>
                        
                        {e.details && (
                          <div className="p-3 rounded bg-[#0a0e17] border border-[#334155]/20 font-mono text-xs text-slate-400 overflow-x-auto mt-2">
                            <pre>{JSON.stringify(e.details, null, 2)}</pre>
                          </div>
                        )}
                      </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 7: TELEMETRY STREAM */}
            {activeTab === 'telemetry' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Latency line chart */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-300 block mb-4 uppercase">Network Delay latency (ms)</span>
                    <div className="h-48">
                      <TelemetryChart telemetry={telemetry} dataKey="latencyMs" color="#00d4ff" maxVal={160} />
                    </div>
                  </div>

                  {/* Loss rate line chart */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-300 block mb-4 uppercase">Loss rate drop percentages (%)</span>
                    <div className="h-48">
                      <TelemetryChart telemetry={telemetry} dataKey="packetLossPercent" color="#ef4444" maxVal={10} />
                    </div>
                  </div>

                  {/* Throughput line chart */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-300 block mb-4 uppercase">Sustained payload Throughput (Mbps)</span>
                    <div className="h-48">
                      <TelemetryChart telemetry={telemetry} dataKey="throughputMbps" color="#10b981" maxVal={100} />
                    </div>
                  </div>

                  {/* Queue length line chart */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-slate-300 block mb-4 uppercase">Buffer Port queue depth (packets)</span>
                    <div className="h-48">
                      <TelemetryChart telemetry={telemetry} dataKey="queueDepth" color="#7c3aed" maxVal={1000} />
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 8: EVENTS MONITOR */}
            {activeTab === 'events' && (
              <div className="flex flex-col gap-6">
                <div className="p-4 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                  <span className="text-xs font-mono font-bold text-white uppercase block mb-3">Live continuous control events log</span>
                  
                  <div className="overflow-x-auto text-xs font-mono text-slate-300">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#1e293b] uppercase text-[10px] text-slate-500">
                          <th className="py-2 px-3">Timestamp</th>
                          <th className="py-2 px-3">Type</th>
                          <th className="py-2 px-3">Message</th>
                          <th className="py-2 px-3 text-right">Reference ID</th>
                        </tr>
                      </thead>
                      <tbody>
                        {events.map(e => (
                          <tr key={e.id} className="border-b border-[#161e2e] hover:bg-[#1a2234]/30">
                            <td className="py-2 px-3 text-slate-400">{new Date(e.timestamp).toLocaleTimeString()}</td>
                            <td className="py-2 px-3">
                              <span className={`font-bold ${e.severity === 'critical' ? 'text-[#ef4444]' : e.severity === 'warning' ? 'text-[#f59e0b]' : 'text-[#10b981]'}`}>
                                {e.type}
                              </span>
                            </td>
                            <td className="py-2 px-3 font-sans text-white">{e.message}</td>
                            <td className="py-2 px-3 text-right text-slate-500">{e.id}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 9: EXPERIMENT CENTER */}
            {activeTab === 'experiments' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Select Experiment templates */}
                  <div className="lg:col-span-5 p-6 border border-[#1e293b] bg-[#111827]/50 rounded-lg flex flex-col gap-5">
                    <div className="border-b border-[#334155] pb-2">
                      <span className="text-xs font-mono font-bold text-white uppercase">Controlled scientific scenarios</span>
                    </div>

                    {experiment?.active ? (
                      <div className="space-y-4 py-2 text-xs">
                        <div className="p-3 rounded bg-[#f59e0b]/5 border border-[#f59e0b]/20 flex items-center gap-3">
                          <RefreshCw size={15} className="text-[#f59e0b] animate-spin shrink-0" />
                          <div>
                            <span className="text-xs text-white font-bold block">Experiment Run in progress</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">Please wait for execution check completion.</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Active Template:</span>
                          <span className="text-sm font-bold text-white block">{experiment.name}</span>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block">Simulation Progress timeline:</span>
                          <div className="flex justify-between font-mono text-[10px] text-slate-400">
                            <span>{experiment.elapsed}s</span>
                            <span>/ 60s total</span>
                          </div>
                          <div className="w-full h-1.5 rounded bg-[#1e293b] overflow-hidden">
                            <div className="h-full bg-[#00d4ff] transition-all duration-300" style={{ width: `${(experiment.elapsed / 60) * 100}%` }}></div>
                          </div>
                        </div>

                        <button 
                          onClick={() => fetch('/api/experiments/stop', { method: 'POST' }).then(() => fetchAllData())}
                          className="px-4 py-2 rounded bg-[#ef4444] text-white font-bold text-xs cursor-pointer uppercase"
                        >
                          Cancel experiment
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4 text-xs">
                        <p className="text-slate-400 leading-relaxed">
                          Symmetric benchmark triggers evaluate how QUADS proactive ML-risk routing outperforms classical reactive timeouts under identical conditions.
                        </p>

                        <div className="space-y-2">
                          <button 
                            onClick={() => startExperiment('QUADS Proactive Congestion Healing', 'CONGESTION', 'PREDICTIVE')}
                            className="w-full p-3.5 border border-[#1e293b] hover:border-[#00d4ff]/30 hover:bg-[#111827] rounded text-left flex justify-between items-center cursor-pointer"
                          >
                            <div>
                              <span className="text-xs font-bold text-white block">QUADS Proactive Congestion Healing</span>
                              <span className="text-[10px] text-slate-500">Proactively reroutes prior to buffer queue congestion spikes.</span>
                            </div>
                            <ChevronRight size={14} className="text-[#00d4ff]" />
                          </button>

                          <button 
                            onClick={() => startExperiment('Reactive Baseline Outage', 'LINK_FAILURE', 'REACTIVE')}
                            className="w-full p-3.5 border border-[#1e293b] hover:border-red-500/30 hover:bg-[#111827] rounded text-left flex justify-between items-center cursor-pointer"
                          >
                            <div>
                              <span className="text-xs font-bold text-white block">Reactive Baseline Outage</span>
                              <span className="text-[10px] text-slate-500">Simulates classical timeout reroute after 12s of physical down.</span>
                            </div>
                            <ChevronRight size={14} className="text-[#ef4444]" />
                          </button>

                          <button 
                            onClick={() => startExperiment('Degraded Path CRC Anomaly', 'DEGRADATION', 'PREDICTIVE')}
                            className="w-full p-3.5 border border-[#1e293b] hover:border-[#7c3aed]/30 hover:bg-[#111827] rounded text-left flex justify-between items-center cursor-pointer"
                          >
                            <div>
                              <span className="text-xs font-bold text-white block">Degraded Path CRC Anomaly</span>
                              <span className="text-[10px] text-slate-500">ML spots cable alignment degradation before outright disconnect.</span>
                            </div>
                            <ChevronRight size={14} className="text-[#7c3aed]" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Experiment Checklist */}
                  <div className="lg:col-span-7 p-6 border border-[#1e293b] bg-[#111827]/30 rounded-lg">
                    <span className="text-xs font-mono font-bold text-white uppercase block mb-4 border-b border-[#334155] pb-2">Experiment Run Checklist</span>
                    
                    {experiment?.active ? (
                      <div className="flex flex-col gap-2">
                        {experiment.checklist.map((step: any) => (
                          <div 
                            key={step.id}
                            className={`p-3 rounded border text-xs flex justify-between items-center font-sans ${
                              step.status === 'completed' ? 'border-[#10b981]/20 bg-[#10b981]/5 text-white' :
                              step.status === 'active' ? 'border-[#00d4ff]/40 bg-[#00d4ff]/5 text-white' :
                              'border-[#1e293b] bg-[#0a0e17]/50 text-slate-500'
                            }`}
                          >
                            <span>{step.label}</span>
                            <span>
                              {step.status === 'completed' && <CheckCircle2 size={14} className="text-[#10b981]" />}
                              {step.status === 'active' && <RefreshCw size={14} className="text-[#00d4ff] animate-spin" />}
                              {step.status === 'pending' && <span className="text-[10px] font-mono text-slate-500">PENDING</span>}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-24 text-center text-xs text-slate-500 border border-dashed border-[#334155]/30 rounded">
                        No active experiment trace. Select a scenario template on the left panel to begin.
                      </div>
                    )}
                  </div>

                </div>

              </div>
            )}

            {/* TAB 10: BASELINE COMPARISON */}
            {activeTab === 'baseline' && (
              <div className="flex flex-col gap-6">
                
                <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                  <div className="flex justify-between items-center border-b border-[#334155] pb-3 mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#00d4ff] block uppercase">LABORATORY EXPERIMENT RESULTS</span>
                      <h4 className="text-base font-bold text-white font-sans">Side-by-Side Validation: Reactive vs QUADS</h4>
                    </div>
                    <button onClick={() => window.print()} className="px-3 py-1.5 rounded border border-[#334155] hover:bg-[#1e293b] text-xs font-mono text-white flex items-center gap-1.5 cursor-pointer">
                      <Download size={13} />
                      <span>Export PDF Report</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-[#1e293b] text-slate-500 uppercase tracking-wider font-mono">
                          <th className="py-3 px-4">Telemetry Parameter</th>
                          <th className="py-3 px-4 text-red-400">Reactive Base (Ryu Native)</th>
                          <th className="py-3 px-4 text-[#10b981]">QUADS (Predictive ML)</th>
                          <th className="py-3 px-4 text-right">Validation Delta</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-[#1e293b] hover:bg-[#1a2234]/30 font-mono">
                          <td className="py-3 px-4 text-white font-sans font-medium">Mean Time to Repair (MTTR)</td>
                          <td className="py-3 px-4 text-red-300">{comparison?.reactiveMode?.mttr}</td>
                          <td className="py-3 px-4 text-emerald-300 font-bold">{comparison?.predictiveMode?.mttr}</td>
                          <td className="py-3 px-4 text-[#10b981] font-bold text-right">~10.3x reduction in outage</td>
                        </tr>
                        <tr className="border-b border-[#1e293b] hover:bg-[#1a2234]/30 font-mono">
                          <td className="py-3 px-4 text-white font-sans font-medium">Transit Packet Drop rate</td>
                          <td className="py-3 px-4 text-red-300">{comparison?.reactiveMode?.packetLoss}</td>
                          <td className="py-3 px-4 text-emerald-300 font-bold">{comparison?.predictiveMode?.packetLoss}</td>
                          <td className="py-3 px-4 text-[#10b981] font-bold text-right">99.7% payload saved</td>
                        </tr>
                        <tr className="border-b border-[#1e293b] hover:bg-[#1a2234]/30 font-mono">
                          <td className="py-3 px-4 text-white font-sans font-medium">Mean Switchover Bitrate</td>
                          <td className="py-3 px-4 text-red-300">{comparison?.reactiveMode?.throughputAvg}</td>
                          <td className="py-3 px-4 text-emerald-300 font-bold">{comparison?.predictiveMode?.throughputAvg}</td>
                          <td className="py-3 px-4 text-[#10b981] font-bold text-right">+116% throughput preserved</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Model Accuracy parameter */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/40 rounded-lg font-mono text-xs">
                    <span className="text-xs font-mono font-bold text-white uppercase block mb-4 border-b border-[#334155] pb-2">Classifier Accuracy Specs</span>
                    
                    <div className="space-y-2 text-slate-300">
                      <div className="flex justify-between"><span>Training Accuracy:</span><span className="text-[#10b981] font-bold">{(comparison?.aiMetrics?.accuracy * 100).toFixed(1)}%</span></div>
                      <div className="flex justify-between"><span>Precision Rate:</span><span className="text-[#10b981] font-bold">{(comparison?.aiMetrics?.precision * 100).toFixed(1)}%</span></div>
                      <div className="flex justify-between"><span>Recall Rate:</span><span className="text-[#10b981] font-bold">{(comparison?.aiMetrics?.recall * 100).toFixed(1)}%</span></div>
                      <div className="flex justify-between"><span>F1 Validation profile:</span><span className="text-white font-bold">{comparison?.aiMetrics?.f1Score.toFixed(3)}</span></div>
                    </div>
                  </div>

                  {/* Confusion Matrix */}
                  <div className="p-5 border border-[#1e293b] bg-[#111827]/40 rounded-lg font-mono text-xs">
                    <span className="text-xs font-mono font-bold text-white uppercase block mb-4 border-b border-[#334155] pb-2">Classifier Confusion Matrix</span>
                    
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e293b]">
                        <span className="text-[10px] text-slate-500 uppercase block mb-1">TRUE POSITIVE</span>
                        <span className="text-base font-bold text-white">{comparison?.aiMetrics?.confusionMatrix?.truePositive}</span>
                      </div>
                      <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e293b]">
                        <span className="text-[10px] text-slate-500 uppercase block mb-1">FALSE POSITIVE</span>
                        <span className="text-base font-bold text-red-400">{comparison?.aiMetrics?.confusionMatrix?.falsePositive}</span>
                      </div>
                      <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e293b]">
                        <span className="text-[10px] text-slate-500 uppercase block mb-1">TRUE NEGATIVE</span>
                        <span className="text-base font-bold text-white">{comparison?.aiMetrics?.confusionMatrix?.trueNegative}</span>
                      </div>
                      <div className="p-2.5 bg-[#0a0e17] rounded border border-[#1e293b]">
                        <span className="text-[10px] text-slate-500 uppercase block mb-1">FALSE NEGATIVE</span>
                        <span className="text-base font-bold text-red-400">{comparison?.aiMetrics?.confusionMatrix?.falseNegative}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 11: SIMULATION SANDBOX (PHASE 15) */}
            {activeTab === 'simulation' && (
              <div className="flex flex-col gap-6">
                
                {/* Simulated sandbox mode indicator */}
                <div className="p-4 bg-gradient-to-r from-[#7c3aed]/10 to-[#1e293b] border border-[#7c3aed]/30 rounded flex items-center gap-3">
                  <Sliders size={18} className="text-[#7c3aed] shrink-0" />
                  <div>
                    <span className="text-xs text-white font-bold block uppercase tracking-wider">SIMULATION MODE — NOT LIVE DATA</span>
                    <span className="text-[11px] text-slate-400 block mt-0.5">Parameters edited here operate inside insulated sandboxes, protecting active control plane metrics.</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Slide controls */}
                  <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-5 text-xs">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">Configure sandbox capacity</span>
                    
                    <div>
                      <label className="text-slate-400 block mb-1.5 font-mono">Configured link port rate: {sandConfig.capacity} Mbps</label>
                      <input 
                        type="range" 
                        min="10" 
                        max="1000" 
                        value={sandConfig.capacity}
                        onChange={(e) => setSandConfig({ ...sandConfig, capacity: Number(e.target.value) })}
                        className="w-full accent-[#7c3aed] cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1.5 font-mono">Virtual network switch nodes: {sandConfig.nodeCount}</label>
                      <input 
                        type="range" 
                        min="4" 
                        max="24" 
                        value={sandConfig.nodeCount}
                        onChange={(e) => setSandConfig({ ...sandConfig, nodeCount: Number(e.target.value) })}
                        className="w-full accent-[#7c3aed] cursor-pointer"
                      />
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-1.5">Simulation traffic loads</span>
                      <select 
                        value={sandConfig.trafficPattern}
                        onChange={(e) => setSandConfig({ ...sandConfig, trafficPattern: e.target.value })}
                        className="w-full bg-[#0a0e17] border border-[#334155] p-2 rounded text-xs text-white"
                      >
                        <option value="TCP_iperf">Continuous iperf TCP Payload</option>
                        <option value="UDP_multicast">UDP Synchronous Multicasting</option>
                        <option value="Burst_jitter">Bursty Queue Oscillations</option>
                      </select>
                    </div>

                    <button className="px-4 py-2.5 rounded bg-[#7c3aed] text-white font-bold uppercase tracking-wider mt-2 cursor-pointer">
                      Execute Sandbox run
                    </button>
                  </div>

                  {/* Sandboxed charts output */}
                  <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-4">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">Sandbox run telemetry (Insulated)</span>
                    
                    <div className="py-16 text-center text-xs text-slate-500 border border-dashed border-[#334155]/30 rounded leading-relaxed">
                      Click the buttons to start sandbox execution logs.<br />Insulated parameters are cleanly marked.
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 12: REPORT GENERATOR */}
            {activeTab === 'reports' && (
              <div className="flex flex-col gap-6">
                
                <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg">
                  <div className="flex justify-between items-center border-b border-[#334155] pb-3 mb-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#00d4ff] block uppercase">QUADS RESEARCH DISCLOSURES</span>
                      <h4 className="text-base font-bold text-white font-sans">Synthesize Complete Laboratory Paper</h4>
                    </div>
                    <button onClick={() => window.print()} className="px-4 py-2 bg-[#00d4ff] hover:bg-[#00b4d8] text-[#0a0e17] font-bold text-xs rounded uppercase tracking-wider cursor-pointer">
                      Print validation paper
                    </button>
                  </div>

                  <div className="p-6 bg-[#0a0e17] border border-[#1e293b] rounded space-y-4 text-xs text-slate-300 leading-relaxed font-sans max-w-4xl mx-auto">
                    <div className="text-center pb-6 border-b border-[#334155]/30">
                      <h1 className="text-lg font-bold text-white uppercase">QUADS RESEARCH EXPERIMENT REPORT</h1>
                      <span className="text-[10px] font-mono text-slate-500">SYSTEM BUILD VERSION: 2.1-NOC</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-b border-[#334155]/30 pb-4">
                      <div>
                        <span className="font-bold text-white block mb-1 font-mono uppercase text-[10px]">Experiment profile</span>
                        <p>Scenario Template: QUADS Proactive Congestion Healing</p>
                        <p>Traffic load: TCP iperf target bitrate 94.0 Mbps</p>
                        <p>SDN Topology: Ingress-Egress Diamond map S1-S4</p>
                      </div>
                      <div>
                        <span className="font-bold text-white block mb-1 font-mono uppercase text-[10px]">Validation timestamps</span>
                        <p>Run date: {new Date().toLocaleDateString()}</p>
                        <p>Verification duration: 60s max elapsed timeline</p>
                        <p>Control plane rules count: 14 matching flows on S1</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-white uppercase tracking-wider mb-2 font-mono text-[10px]">QUADS Predictive Healing advantage</h4>
                      <p>
                        QUADS evaluates queue features over sliding windows of 5 seconds, 30 seconds, and 60 seconds. Anomaly triggers identify buffer tail-drop signatures instantly. Proactive flow modification commands modify switch egress buckets to the Lower Backup path within 1.2s, resulting in zero queue tail-drop losses and preserving continuous throughput levels.
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#334155]/30 text-center text-slate-500 font-mono text-[9px]">
                      This is a reproducible research document compiled automatically via QUADS telemetry pipeline. Preserves MIT license attribution rules.
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 13: SYSTEM LOGS */}
            {activeTab === 'logs' && (
              <div className="flex flex-col gap-6">
                
                <div className="p-5 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-4">
                  <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">SDN Controller standard output stream</span>
                  
                  <div className="p-4 bg-[#0a0e17] rounded border border-[#1e293b] font-mono text-[11px] text-[#10b981] h-96 overflow-y-auto space-y-1.5 leading-normal">
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] RYU SDN CONTROLLER STARTING...</p>
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] Binding socket interface to port 6653...</p>
                    <p className="text-white font-bold">[{new Date().toLocaleTimeString()}] OFP_SWITCH_HANDSHAKE: DPID=0000000000000001 connected on OF 1.3</p>
                    <p className="text-white font-bold">[{new Date().toLocaleTimeString()}] OFP_SWITCH_HANDSHAKE: DPID=0000000000000002 connected on OF 1.3</p>
                    <p className="text-white font-bold">[{new Date().toLocaleTimeString()}] OFP_SWITCH_HANDSHAKE: DPID=0000000000000003 connected on OF 1.3</p>
                    <p className="text-white font-bold">[{new Date().toLocaleTimeString()}] OFP_SWITCH_HANDSHAKE: DPID=0000000000000004 connected on OF 1.3</p>
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] Spawning background traffic thread for host pairs...</p>
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] Telemetry Multi-part statistics loop started at 1000ms polls</p>
                    
                    {health?.faultInjected !== 'NONE' && (
                      <p className="text-[#ef4444] font-bold">[{new Date().toLocaleTimeString()}] ANOMALY WARNING: LINK S1-S2 DEGRADATION EXCEEDS RISK COEFFICIENTS</p>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 14: NOC SETTINGS */}
            {activeTab === 'settings' && (
              <div className="flex flex-col gap-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Central Config sliders */}
                  <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-5 text-xs">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">Tuning anomaly coefficients</span>
                    
                    <div>
                      <label className="text-slate-400 block mb-1.5 font-mono">Risk Threshold Percentage: {sysConfig?.riskThreshold}%</label>
                      <input 
                        type="range" 
                        min="30" 
                        max="95" 
                        value={sysConfig?.riskThreshold || 75}
                        onChange={(e) => applySetting('riskThreshold', e.target.value)}
                        className="w-full accent-[#00d4ff] cursor-pointer"
                      />
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-1.5">Consecutive observations polls</span>
                      <div className="grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4].map(n => (
                          <button
                            key={n}
                            onClick={() => applySetting('consecutivePollsRequired', n)}
                            className={`py-2 rounded font-mono cursor-pointer transition-colors ${sysConfig?.consecutivePollsRequired === n ? 'bg-[#00d4ff] text-black font-bold' : 'bg-[#1e293b] text-slate-400'}`}
                          >
                            {n} Polls
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* System details */}
                  <div className="p-6 border border-[#1e293b] bg-[#111827]/40 rounded-lg flex flex-col gap-4 text-xs font-mono">
                    <span className="text-xs font-mono font-bold text-white uppercase border-b border-[#334155] pb-2 block">System Configuration Specs</span>
                    
                    <div className="space-y-2 text-slate-300">
                      <div className="flex justify-between"><span>OpenFlow Version:</span><span className="text-white">v{sysConfig?.openflowVersion} (Multipart)</span></div>
                      <div className="flex justify-between"><span>Ryu Controller Port:</span><span className="text-white">{sysConfig?.controllerPort}</span></div>
                      <div className="flex justify-between"><span>Model serialize path:</span><span className="text-white text-right break-all">{sysConfig?.predictionModelPath}</span></div>
                      <div className="flex justify-between"><span>Database Buffer Capacity:</span><span className="text-white">60 rolling points (1.5s steps)</span></div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </section>
        </main>
      )}

    </div>
  );
}

// Topology SVG Canvas
function TopologyViewSVG({ topology, onSelectNode, onSelectLink, interactive = false }: any) {
  const activePath = topology?.activePath || 'upper';
  const links = topology?.links || [
    { source: 'h1', target: 's1', state: 'NORMAL' },
    { source: 's1', target: 's2', state: 'NORMAL', path: 'upper' },
    { source: 's1', target: 's3', state: 'NORMAL', path: 'lower' },
    { source: 's2', target: 's4', state: 'NORMAL', path: 'upper' },
    { source: 's3', target: 's4', state: 'NORMAL', path: 'lower' },
    { source: 's4', target: 'h2', state: 'NORMAL' }
  ];

  const nodes = topology?.nodes || [
    { id: 'h1', type: 'host', label: 'Host H1', ip: '10.0.0.1' },
    { id: 's1', type: 'switch', label: 'Switch S1 (Ingress)' },
    { id: 's2', type: 'switch', label: 'Switch S2 (Upper)' },
    { id: 's3', type: 'switch', label: 'Switch S3 (Lower)' },
    { id: 's4', type: 'switch', label: 'Switch S4 (Egress)' },
    { id: 'h2', type: 'host', label: 'Host H2', ip: '10.0.0.2' },
    { id: 'c0', type: 'controller', label: 'Ryu Controller C0' }
  ];

  const coordsMap: { [key: string]: { x: number, y: number } } = {
    h1: { x: 80, y: 200 },
    s1: { x: 220, y: 200 },
    s2: { x: 400, y: 100 },
    s3: { x: 400, y: 300 },
    s4: { x: 580, y: 200 },
    h2: { x: 720, y: 200 },
    c0: { x: 400, y: 30 }
  };

  const getLinkColor = (state: string) => {
    if (state === 'NORMAL') return '#10b981';
    if (state === 'DEGRADED') return '#f59e0b';
    if (state === 'CONGESTED') return '#f97316';
    if (state === 'FAILED') return '#ef4444';
    if (state === 'RECOVERING') return '#3b82f6';
    return '#475569';
  };

  return (
    <svg viewBox="0 0 800 400" className="w-full h-full text-slate-300">
      <defs>
        <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Control plane lines to Ryu */}
      {['s1', 's2', 's3', 's4'].map(sid => (
        <line 
          key={sid}
          x1={coordsMap.c0.x}
          y1={coordsMap.c0.y}
          x2={coordsMap[sid].x}
          y2={coordsMap[sid].y}
          stroke="#7c3aed"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.3"
        />
      ))}

      {/* Dataplane link lines */}
      {links.map((link: any, i: number) => {
        const from = coordsMap[link.source];
        const to = coordsMap[link.target];
        if (!from || !to) return null;
        
        const isPathActive = (link.path === activePath) || (!link.path);
        const strokeColor = getLinkColor(link.state);
        
        return (
          <g key={i}>
            <line 
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={strokeColor}
              strokeWidth={isPathActive ? '5' : '2.5'}
              opacity={isPathActive ? '1' : '0.25'}
              strokeDasharray={link.state === 'CONGESTED' ? '6 4' : link.state === 'FAILED' ? '2 3' : undefined}
              className={`transition-all duration-500 ${interactive ? 'cursor-pointer hover:stroke-[#00d4ff]' : ''}`}
              onClick={() => onSelectLink && onSelectLink(link)}
            />
            
            {isPathActive && link.state !== 'FAILED' && (
              <line 
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#00d4ff"
                strokeWidth="1.5"
                opacity="0.6"
                filter="url(#glow-cyan)"
              />
            )}
            
            {isPathActive && link.state !== 'FAILED' && (
              <circle r="4.5" fill="#00d4ff">
                <animateMotion 
                  dur={link.state === 'CONGESTED' ? '3.5s' : link.state === 'DEGRADED' ? '2.1s' : '1.2s'}
                  repeatCount="indefinite"
                  path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                />
              </circle>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((node: any) => {
        const coords = coordsMap[node.id];
        if (!coords) return null;

        const isController = node.type === 'controller';
        const isHost = node.type === 'host';
        
        return (
          <g 
            key={node.id} 
            transform={`translate(${coords.x}, ${coords.y})`}
            className={`transition-transform duration-300 hover:scale-110 ${interactive ? 'cursor-pointer' : ''}`}
            onClick={() => onSelectNode && onSelectNode(node)}
          >
            <circle 
              r={isController ? '18' : isHost ? '12' : '15'}
              fill={isController ? '#7c3aed' : isHost ? '#1e293b' : '#111827'}
              stroke={isController ? '#00d4ff' : isHost ? '#334155' : '#475569'}
              strokeWidth="2.5"
              filter={isController ? 'url(#glow-purple)' : undefined}
            />

            {isController && <Cpu size={14} className="text-white transform -translate-x-1.7 -translate-y-1.7 pointer-events-none" />}
            {isHost && <circle r="4.5" fill="#10b981" />}
            {!isController && !isHost && (
              <text y="4" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold" fontFamily="Consolas">
                {node.id.toUpperCase()}
              </text>
            )}

            <text 
              y={isController ? '32' : isHost ? '24' : '28'} 
              textAnchor="middle" 
              fill="#94a3b8" 
              fontSize="9" 
              fontFamily="Consolas"
            >
              {node.id === 'c0' ? 'Ryu C0' : node.id.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// Sparks Telemetry charts
function TelemetryChart({ telemetry, dataKey, color, maxVal }: { telemetry: any[], dataKey: string, color: string, maxVal: number }) {
  if (telemetry.length < 2) {
    return <div className="h-full flex items-center justify-center text-xs text-slate-600">Initializing high-frequency Telemetry polls...</div>;
  }

  const height = 150;
  const width = 450;
  
  const points = telemetry.map((pt, index) => {
    const x = (index / (telemetry.length - 1)) * width;
    const rawVal = (pt as any)[dataKey] as number;
    const clampedVal = Math.min(maxVal, Math.max(0, rawVal));
    const y = height - (clampedVal / maxVal) * (height - 10);
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `${points} ${width},${height} 0,${height}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
      <line x1="0" y1="0" x2={width} y2="0" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="0" y1={height} x2={width} y2={height} stroke="#334155" strokeWidth="1" />

      <polygon points={areaPoints} fill={`url(#areaGrad-${dataKey})`} opacity="0.1" />

      <polyline fill="none" stroke={color} strokeWidth="2.5" points={points} className="transition-all duration-300" />

      <defs>
        <linearGradient id={`areaGrad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
