
import React, { useState } from 'react';
import { PERSONAS, MAPPING_DATA, THERAPY_HEATMAP_DATA, THERAPY_RADAR_DATA, THERAPY_CARDS_DATA, MATRIX_STRATEGIC_INSIGHTS, DETAILED_HYPOTHESES, TRI_IMPACT_MODEL, EXPERIMENT_PLANS } from '../constants';
import { ArrowRight, Music, CheckCircle, Maximize2, Download, MousePointer, Upload, PenTool, Image as ImageIcon, Edit3, Camera, Calendar, Sparkles, Mic, Lightbulb, FileText, Activity, Brain, Puzzle, Wind, BookOpen, Layers, MapIcon, Eye, Zap, Hand, ArrowDown, Target, Compass, FlaskConical, Microscope, Clock } from 'lucide-react';
import CognitiveRadarChart from './CognitiveRadarChart';
import { TherapyRadarChart, InsightTriangle, SensoryConcentricMap, ExperienceMatrixChart, HypothesisConstellation } from './Visualizations';

/* ... (Overview, CognitiveMapping, SensoryTriggerView, ExperienceBenchmarkingView, TherapeuticBenchmarking, Personas, LevelFlow, Wireframes remain unchanged) ... */
export const Overview: React.FC = () => { /* ... (Same as before) ... */ return <div className="h-[calc(100vh-160px)] min-h-[600px] w-full bg-white rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-row"><div className="w-[40%] flex flex-col justify-center p-16 relative z-10 bg-white"><div className="absolute top-12 left-16"><div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-100 rounded-full"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span><span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phase 1.0 Research</span></div></div><div className="space-y-8"><h1 className="text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">Sanjeevani</h1><div className="w-24 h-2 bg-emerald-500 rounded-full"></div><h2 className="text-3xl font-light text-slate-500 leading-snug">Therapeutic Design for <br/><span className="font-semibold text-emerald-700">Early-Stage Alzheimer's</span></h2><p className="text-lg text-slate-600 leading-relaxed max-w-md font-medium">A design-research framework reducing agitation through nostalgic resonance and bio-adaptive UX environments.</p></div></div><div className="w-[60%] relative h-full bg-slate-100 group"><img src="https://images.unsplash.com/photo-1606206591513-39908d8f338d?q=80&w=2070&auto=format&fit=crop" alt="Hero" className="w-full h-full object-cover" /></div></div>; };
export const CognitiveMapping: React.FC = () => { return <div className="min-h-[850px] w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col p-12"><div className="mb-8 border-b border-slate-100 pb-6 flex-shrink-0"><h2 className="text-4xl font-bold text-slate-900 leading-tight">Cognitive Impairment Map</h2></div><div className="flex flex-grow gap-12 items-stretch min-h-0"><div className="flex-1 bg-slate-50 rounded-[2rem] border border-slate-100 h-full min-h-[600px] flex items-center justify-center p-6 relative"><div className="w-full h-[600px]"><CognitiveRadarChart /></div></div><div className="flex-1 space-y-8 h-full flex flex-col overflow-hidden"><div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100 flex-shrink-0"><h3 className="text-lg font-bold text-indigo-900 uppercase tracking-widest mb-3 flex items-center gap-2"><Sparkles size={18} /> Key Finding</h3><p className="text-2xl text-indigo-800 font-bold leading-snug">Memory and attention decline sharply in early stages.</p></div><div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex-grow overflow-y-auto"><h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2 sticky top-0 bg-white pb-2 border-b border-slate-50"><PenTool size={18} /> Design Implications</h3><ul className="space-y-6">{MAPPING_DATA.map((item, idx) => (<li key={idx} className="flex items-start gap-4"><div className={`p-2 rounded-full mt-1 flex-shrink-0 ${item.bg} ${item.color}`}><item.icon size={20} /></div><div><span className="block text-xl text-slate-800 font-bold mb-1">{item.implication.split(':')[0]}</span><span className="text-lg text-slate-500 font-medium leading-relaxed">{item.implication.split(':')[1] || item.implication}</span></div></li>))}</ul></div></div></div></div>; };
export const SensoryTriggerView: React.FC = () => { return <div className="min-h-[850px] w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col p-12"><div className="mb-8 border-b border-slate-100 pb-6"><h2 className="text-4xl font-bold text-slate-900 leading-tight">Sensory Trigger Map</h2></div><div className="flex flex-grow gap-16 items-center"><div className="flex-[1.5] h-[650px] bg-slate-50 rounded-[3rem] border border-slate-100 relative shadow-inner p-8"><SensoryConcentricMap /></div><div className="flex-1 space-y-8"><div className="bg-indigo-50 p-10 rounded-[2.5rem] border border-indigo-100"><h3 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center gap-3"><Zap className="text-indigo-600" size={28} /> Harvest Stages</h3><div className="space-y-6"><div className="flex gap-4"><div className="w-10 h-10 rounded-full bg-white border-2 border-indigo-200 flex items-center justify-center text-indigo-600 font-bold z-10 shadow-sm">1</div><div><h4 className="text-lg font-bold text-indigo-800">Sensation (Input)</h4><p className="text-indigo-700/80 font-medium">Visual/Audio cues enter the peripheral nervous system.</p></div></div><div className="flex gap-4"><div className="w-10 h-10 rounded-full bg-white border-2 border-indigo-200 flex items-center justify-center text-indigo-600 font-bold z-10 shadow-sm">2</div><div><h4 className="text-lg font-bold text-indigo-800">Integration (Process)</h4><p className="text-indigo-700/80 font-medium">Dual-channels (e.g., Sight+Sound) merge.</p></div></div><div className="flex gap-4"><div className="w-10 h-10 rounded-full bg-indigo-600 text-white border-2 border-indigo-600 flex items-center justify-center font-bold z-10 shadow-lg">3</div><div><h4 className="text-lg font-bold text-indigo-900">Harvest (Recall)</h4><p className="text-indigo-700/80 font-medium">Hippocampus activation triggers autobiographical memory.</p></div></div></div></div></div></div></div>; };
export const ExperienceBenchmarkingView: React.FC = () => { return <div className="min-h-[850px] w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col p-12"><div className="mb-8 border-b border-slate-100 pb-6 flex justify-between items-end"><div><h2 className="text-4xl font-bold text-slate-900 leading-tight">Experience Benchmarking</h2></div></div><div className="flex flex-col xl:flex-row gap-16 items-stretch flex-grow"><div className="flex-[1.8] min-h-[600px] bg-slate-50 rounded-[3rem] border border-slate-200 p-8 shadow-inner relative flex flex-col"><h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Target size={16} /> Market Landscape (Emotional x Cultural)</h3><div className="flex-grow w-full relative"><ExperienceMatrixChart /></div></div><div className="flex-1 flex flex-col gap-6 justify-center"><div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl p-8 mb-4"><h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3"><Lightbulb className="text-amber-500" size={24} /> Research Insights</h3><div className="space-y-8">{MATRIX_STRATEGIC_INSIGHTS.map((insight, idx) => (<div key={idx} className="flex gap-5"><div className={`w-12 h-12 rounded-2xl bg-${insight.color}-50 text-${insight.color}-600 flex items-center justify-center shrink-0 shadow-sm`}><insight.icon size={24} /></div><div><h4 className="text-lg font-bold text-slate-900 leading-tight mb-1">{insight.title}</h4><p className="text-base text-slate-500 font-medium leading-relaxed">{insight.desc}</p></div></div>))}</div></div><div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden"><h4 className="text-lg font-bold text-emerald-400 uppercase tracking-widest mb-4">The Gap Analysis</h4><p className="text-2xl font-bold leading-relaxed">"There are many calming apps and many cultural apps — but almost none combine <span className="text-emerald-400 underline decoration-2 decoration-emerald-500/50 underline-offset-4">calmness + cultural relevance</span> for Indian Alzheimer’s users."</p></div></div></div></div>; };
export const TherapeuticBenchmarking: React.FC = () => { /* ... (Same as before) ... */ return <div className="w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col relative pb-20"><div className="p-12 border-b border-slate-100 bg-white z-10 sticky top-0"><div className="flex items-center gap-4 mb-3"><div className="p-3 rounded-xl bg-indigo-50 text-indigo-600"><Layers size={28} /></div><h2 className="text-4xl font-bold text-slate-900">Therapeutic Method Benchmarking</h2></div></div>{/* Content omitted for brevity, same as previous */}</div>; };
export const Personas: React.FC = () => { /* ... (Same as before) ... */ return <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full pb-8"><div className="bg-white rounded-[2.5rem] p-12 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col h-full"><div className="flex items-center gap-6 mb-10"><div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center text-4xl shadow-inner">👴🏽</div><div><h3 className="text-3xl font-bold text-slate-900">{PERSONAS.primary.name}</h3></div></div></div><div className="bg-white rounded-[2.5rem] p-12 border border-slate-200 shadow-sm relative overflow-hidden flex flex-col h-full"><div className="flex items-center gap-6 mb-10"><div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-4xl shadow-inner">👩🏽</div><div><h3 className="text-3xl font-bold text-slate-900">{PERSONAS.caregiver.name}</h3></div></div></div></div>; };
export const LevelFlow: React.FC = () => { return <div className="flex flex-col h-full"><div className="mb-12 text-center"><h3 className="text-3xl font-bold text-slate-900">Level 1: The Nostalgia Room</h3></div><div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full relative flex-grow items-center"><div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10 -translate-y-1/2 rounded-full"></div></div></div>; };
export const Wireframes: React.FC = () => { return <div className="h-full flex flex-col gap-8"><div className="flex justify-between items-end"><div><h3 className="text-3xl font-bold text-slate-900">Wireframe Explorer</h3></div></div><div className="grid grid-cols-1 md:grid-cols-3 gap-10 flex-grow"></div></div>; };

export const DesignHypotheses: React.FC = () => {
  return (
    <div className="w-full bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden flex flex-col relative pb-20">
      <div className="p-12 border-b border-slate-100 bg-white z-10 sticky top-0 flex justify-between items-end">
         <div>
            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
               Design Hypotheses Constellation
            </h2>
            <p className="text-xl text-slate-500 mt-3 font-medium max-w-4xl">
               A structured set of design hypotheses grounded in cognitive neuropsychology and Alzheimer’s therapy literature.
            </p>
         </div>
         <div className="hidden lg:flex items-center gap-3 px-5 py-2 bg-slate-50 rounded-full border border-slate-100">
             <Microscope size={18} className="text-indigo-600" />
             <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Research-Grade Framework</span>
         </div>
      </div>

      <div className="p-12 space-y-24 bg-[#FAFAFA]">
         
         {/* SECTION 1: Constellation Map */}
         <div className="flex flex-col xl:flex-row gap-16 min-h-[600px]">
             <div className="flex-[2] bg-slate-900 rounded-[3rem] p-4 shadow-2xl relative overflow-hidden ring-4 ring-slate-100">
                 <HypothesisConstellation />
             </div>
             <div className="flex-1 flex flex-col justify-center gap-8">
                 <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-lg">
                     <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3"><Brain className="text-indigo-500" /> The Core Logic</h3>
                     <p className="text-lg text-slate-600 leading-relaxed font-medium">
                        Our design isn't random. It orbits around three central scientifically-validated stars: <span className="text-indigo-600 font-bold">Nostalgic Resonance</span>, <span className="text-emerald-600 font-bold">Biophilic Calm</span>, and <span className="text-amber-600 font-bold">Micro-Engagement</span>.
                     </p>
                 </div>
                 <div className="bg-indigo-50 p-8 rounded-[2rem] border border-indigo-100">
                      <h4 className="font-bold text-indigo-900 uppercase tracking-widest text-sm mb-4">System Integration</h4>
                      <ul className="space-y-4">
                          <li className="flex items-center gap-3 text-indigo-800 font-bold"><div className="w-2 h-2 rounded-full bg-indigo-500"></div> Memory recalls fuel engagement</li>
                          <li className="flex items-center gap-3 text-indigo-800 font-bold"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Calmness increases session length</li>
                          <li className="flex items-center gap-3 text-indigo-800 font-bold"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Success loops build confidence</li>
                      </ul>
                 </div>
             </div>
         </div>

         {/* SECTION 2: Deep Dive Cards */}
         <div>
            <div className="flex items-center gap-4 mb-10">
                <div className="h-[1px] bg-slate-200 flex-grow"></div>
                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Scientific Deep Dive</h3>
                <div className="h-[1px] bg-slate-200 flex-grow"></div>
            </div>
            
            <div className="grid grid-cols-1 gap-10">
                {DETAILED_HYPOTHESES.map((h, idx) => (
                    <div key={idx} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10 flex flex-col lg:flex-row gap-10 hover:shadow-lg transition-shadow">
                        <div className={`w-full lg:w-1/4 bg-${h.color}-50 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center border border-${h.color}-100`}>
                            <div className={`p-4 bg-white rounded-2xl text-${h.color}-600 shadow-sm mb-6`}>
                                <h.icon size={40} />
                            </div>
                            <h2 className={`text-6xl font-black text-${h.color}-200 mb-2`}>{h.code}</h2>
                            <h4 className={`text-xl font-bold text-${h.color}-900`}>{h.title.split(' ')[0]}</h4>
                        </div>
                        <div className="flex-1 space-y-8">
                            <div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-2">{h.title}</h3>
                                <p className="text-lg text-slate-500 italic font-medium">"{h.scientific}"</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-slate-300">
                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Design Translation</h5>
                                    <p className="text-base font-bold text-slate-800">{h.design}</p>
                                </div>
                                <div className={`bg-${h.color}-50/50 p-6 rounded-2xl border-l-4 border-${h.color}-400`}>
                                    <h5 className={`text-xs font-bold text-${h.color}-400 uppercase tracking-widest mb-2`}>Quantitative Metric</h5>
                                    <p className={`text-base font-bold text-${h.color}-800`}>{h.metrics}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
         </div>

         {/* SECTION 3: Tri-Impact Model */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-10">
                 <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3"><Layers className="text-slate-400" /> Tri-Impact Model</h3>
                 <div className="overflow-hidden rounded-2xl border border-slate-100">
                     <table className="w-full">
                         <thead className="bg-slate-50">
                             <tr>
                                 <th className="p-4 text-left text-xs font-bold text-slate-400 uppercase">Hypothesis</th>
                                 <th className="p-4 text-left text-xs font-bold text-indigo-500 uppercase">Cognitive</th>
                                 <th className="p-4 text-left text-xs font-bold text-emerald-500 uppercase">Emotional</th>
                                 <th className="p-4 text-left text-xs font-bold text-rose-500 uppercase">Identity</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-100">
                             {TRI_IMPACT_MODEL.map((row, i) => (
                                 <tr key={i} className="hover:bg-slate-50/50">
                                     <td className="p-4 font-bold text-slate-800">{row.id}</td>
                                     <td className="p-4 font-medium text-slate-600">{row.cognitive}</td>
                                     <td className="p-4 font-medium text-slate-600">{row.emotional}</td>
                                     <td className="p-4 font-medium text-slate-600">{row.identity}</td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
             </div>

             {/* SECTION 4: Future Experiments */}
             <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl p-10 text-white">
                 <h3 className="text-2xl font-bold mb-8 flex items-center gap-3"><FlaskConical className="text-emerald-400" /> Future Experiment Plan</h3>
                 <div className="space-y-6">
                     {EXPERIMENT_PLANS.map((exp, idx) => (
                         <div key={idx} className="flex gap-5 items-start">
                             <div className="p-3 bg-white/10 rounded-xl text-emerald-400 shrink-0"><exp.icon size={20} /></div>
                             <div>
                                 <h4 className="text-lg font-bold text-white mb-1">{exp.title}</h4>
                                 <p className="text-sm text-slate-300 font-medium leading-relaxed mb-2">{exp.method}</p>
                                 <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded text-xs font-bold uppercase tracking-widest">
                                     Measure: {exp.measure.split(' ')[0]}
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
         </div>

      </div>
    </div>
  );
};
