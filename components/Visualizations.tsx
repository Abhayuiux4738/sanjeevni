
import React, { useState, useRef } from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Cell, LabelList, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ReferenceArea, ReferenceLine, Customized } from 'recharts';
import { JOURNEY_DATA, EXPERIENCE_MATRIX_POINTS, STORYBOARD_STEPS, THERAPY_TRIANGLE_DATA, SENSORY_TRIGGER_DATA, HYPOTHESIS_NODES, HYPOTHESIS_LINKS, THERAPY_RADAR_DATA } from '../constants';
import { AlertCircle, Zap, Smile, CheckCircle, Tablet, Radio, Volume2, CloudDrizzle, CloudLightning, Sun, Activity, Upload, Image as ImageIcon, Music, Heart, Eye, Hand, Wind, Brain, User, ArrowUpRight, Target, Star, Hexagon, ZoomIn, ZoomOut, RotateCcw, Move, MousePointer2 } from 'lucide-react';

export const JourneyMap: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold text-slate-800 flex items-center gap-4">
               <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600"><Activity size={28} /></div>
               User Journey: The "Sundowning" Episode
            </h3>
            <div className="flex gap-6 text-sm font-bold text-slate-500">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Positive Peak</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-slate-300"></span> Baseline</span>
            </div>
        </div>
        
        {/* Graph Container */}
        <div className="relative flex-grow flex flex-col justify-center">
            <div className="h-64 w-full relative mb-12">
                {/* SVG Curve */}
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="40%" stopColor="#fbbf24" />
                    <stop offset="70%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                </defs>
                <path 
                    d="M 50 200 C 200 200, 300 180, 500 100 S 800 40, 1100 60 L 1400 60" 
                    fill="none" 
                    stroke="url(#lineGradient)" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                />
                </svg>

                {/* Nodes */}
                <div className="absolute inset-0 grid grid-cols-5 items-center">
                    {JOURNEY_DATA.map((step, idx) => {
                        const positions = ['80%', '40%', '20%', '15%', '20%']; 
                        return (
                            <div key={idx} className="flex justify-center h-full relative pointer-events-none">
                                <div 
                                    style={{ top: positions[idx] }} 
                                    className={`absolute w-8 h-8 rounded-full border-4 border-white shadow-lg cursor-pointer pointer-events-auto transition-all hover:scale-125 ${activeStep === idx ? 'scale-125 ring-4 ring-emerald-200' : ''}`}
                                    onMouseEnter={() => setActiveStep(idx)}
                                    onMouseLeave={() => setActiveStep(null)}
                                >
                                    <div className={`w-full h-full rounded-full ${idx > 2 ? 'bg-emerald-500' : idx === 2 ? 'bg-yellow-500' : 'bg-slate-400'}`}></div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Labels */}
            <div className="grid grid-cols-5 gap-8">
                {JOURNEY_DATA.map((step, idx) => (
                    <div key={idx} className={`text-center transition-opacity duration-300 ${activeStep !== null && activeStep !== idx ? 'opacity-30' : 'opacity-100'}`}>
                        <div className="mb-4">
                             <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 uppercase tracking-widest">{step.stage}</span>
                        </div>
                        <h4 className="font-bold text-slate-800 text-xl mb-4 leading-tight">{step.action}</h4>
                        <div className="bg-rose-50 p-3 rounded-xl border border-rose-100 mb-2">
                            <p className="text-xs font-bold text-rose-500 uppercase mb-1">Pain Point</p>
                            <p className="text-sm font-medium text-slate-700">{step.pain}</p>
                        </div>
                         <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                            <p className="text-xs font-bold text-emerald-500 uppercase mb-1">Opportunity</p>
                            <p className="text-sm font-medium text-slate-700">{step.opp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export const SensoryConcentricMap: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {SENSORY_TRIGGER_DATA.map((trigger, index) => (
        <div key={index} className={`absolute rounded-full border-2 border-${trigger.color}-200 bg-${trigger.color}-50/30 flex items-center justify-center`}
             style={{ width: `${(4-index)*20 + 20}%`, height: `${(4-index)*20 + 20}%`, zIndex: index }}>
          <div className="flex flex-col items-center">
            <trigger.icon size={24} className={`text-${trigger.color}-600 mb-2`} />
            <span className={`text-${trigger.color}-800 font-bold text-xs uppercase`}>{trigger.type}</span>
          </div>
        </div>
      ))}
    </div>
  )
};

export const Storyboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full overflow-y-auto pb-4">
      {STORYBOARD_STEPS.map((step, idx) => (
        <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <div className="mb-4 text-emerald-600 font-bold text-sm uppercase tracking-widest">Step {idx + 1}</div>
            <h3 className="text-lg font-bold mb-2 text-slate-800">{step.title}</h3>
            <p className="text-slate-600 font-medium">{step.desc}</p>
        </div>
      ))}
    </div>
  );
};

export const Benchmarking: React.FC = () => {
    return (
        <div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-200">
             <h3 className="text-2xl font-bold mb-6">Benchmarking Analysis</h3>
             <div className="space-y-4">
                 {EXPERIENCE_MATRIX_POINTS.map((point, i) => (
                     <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                         <span className="font-bold text-slate-700">{point.name}</span>
                         <span className="text-sm text-slate-500">{point.desc}</span>
                     </div>
                 ))}
             </div>
        </div>
    )
};

export const TherapyRadarChart: React.FC<{ data?: any[] }> = ({ data }) => {
  // Use data prop or fallback to one of the datasets for visualization if not provided
  const chartData = data || THERAPY_RADAR_DATA.reminiscence;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
        <PolarGrid stroke="#e2e8f0" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} />
        <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
        <Radar name="Therapy" dataKey="A" stroke="#4f46e5" strokeWidth={3} fill="#4f46e5" fillOpacity={0.3} />
        <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
            itemStyle={{ color: '#4f46e5', fontWeight: 'bold' }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};

export const InsightTriangle: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <XAxis type="number" dataKey="x" hide domain={[0, 100]} />
        <YAxis type="number" dataKey="y" hide domain={[0, 100]} />
        <Scatter data={THERAPY_TRIANGLE_DATA} fill="#8884d8">
            {THERAPY_TRIANGLE_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#4f46e5" : "#10b981"} />
            ))}
            <LabelList dataKey="label" position="top" style={{ fontWeight: 'bold', fill: '#475569' }} />
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  )
};

const CustomScatterShape = (props: any) => {
  const { cx, cy, fill, payload } = props;
  const isHero = payload.type === 'hero';

  return (
    <g className="group cursor-pointer" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {/* Invisible larger circle for easier hovering */}
      <circle cx={cx} cy={cy} r={40} fill="transparent" />
      
      {isHero ? (
        <g className="animate-pulse-glow hover:scale-110 transition-transform duration-300 ease-out" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {/* Hero Pulse Effect */}
          <circle cx={cx} cy={cy} r={28} fill={fill} fillOpacity={0.2} className="animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <circle cx={cx} cy={cy} r={18} fill={fill} fillOpacity={0.4} />
          <circle cx={cx} cy={cy} r={12} fill={fill} stroke="#ffffff" strokeWidth={3} className="drop-shadow-xl" />
          <Star x={cx - 7} y={cy - 7} size={14} fill="#ffffff" stroke="none" className="animate-[spin_6s_linear_infinite]" style={{ transformOrigin: 'center' }} />
        </g>
      ) : (
        <g className="hover:scale-125 transition-all duration-300 ease-out">
            <circle 
                cx={cx} 
                cy={cy} 
                r={12} 
                fill={fill} 
                stroke="#ffffff" 
                strokeWidth={2} 
                fillOpacity={0.9}
                className="drop-shadow-md hover:drop-shadow-xl"
            />
        </g>
      )}
    </g>
  );
};

export const ExperienceMatrixChart: React.FC = () => {
    const [xDomain, setXDomain] = useState<[number, number]>([0, 10]);
    const [yDomain, setYDomain] = useState<[number, number]>([0, 10]);
    const [isPanning, setIsPanning] = useState(false);
    const lastPos = useRef<{x: number, y: number} | null>(null);
    const chartRef = useRef<HTMLDivElement>(null);

    const getQuadrantInfo = (x: number, y: number) => {
        if (x >= 5 && y >= 5) return { label: "The Sweet Spot", color: "text-emerald-700", bg: "bg-emerald-100", desc: "High Comfort + High Relevance" };
        if (x < 5 && y < 5) return { label: "High Anxiety Zone", color: "text-rose-700", bg: "bg-rose-100", desc: "Low Comfort + Low Relevance" };
        if (x < 5 && y >= 5) return { label: "Generic / Impersonal", color: "text-blue-700", bg: "bg-blue-100", desc: "High Comfort + Low Relevance" };
        return { label: "Cultural Mismatch", color: "text-orange-700", bg: "bg-orange-100", desc: "Low Comfort + High Relevance" };
    };

    const handleWheel = (e: React.WheelEvent) => { e.stopPropagation(); zoomAroundCenter(e.deltaY > 0 ? 1.1 : 0.9); };
    const zoomAroundCenter = (factor: number) => {
        const xRange = xDomain[1] - xDomain[0];
        const yRange = yDomain[1] - yDomain[0];
        const newXRange = xRange * factor;
        const newYRange = yRange * factor;
        if (newXRange < 2 || newYRange < 2) return;
        if (newXRange > 12 || newYRange > 12) { resetView(); return; }
        const xCenter = (xDomain[0] + xDomain[1]) / 2;
        const yCenter = (yDomain[0] + yDomain[1]) / 2;
        setXDomain([xCenter - newXRange / 2, xCenter + newXRange / 2]);
        setYDomain([yCenter - newYRange / 2, yCenter + newYRange / 2]);
    };
    const resetView = () => { setXDomain([0, 10]); setYDomain([0, 10]); };
    const zoomToQuadrant = (quad: 'TL' | 'TR' | 'BL' | 'BR') => {
        switch(quad) {
            case 'TL': setXDomain([0, 5.5]); setYDomain([4.5, 10]); break;
            case 'TR': setXDomain([4.5, 10]); setYDomain([4.5, 10]); break;
            case 'BL': setXDomain([0, 5.5]); setYDomain([0, 5.5]); break;
            case 'BR': setXDomain([4.5, 10]); setYDomain([0, 5.5]); break;
        }
    };
    const handleMouseDown = (e: React.MouseEvent) => { setIsPanning(true); lastPos.current = { x: e.clientX, y: e.clientY }; };
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isPanning || !lastPos.current) return;
        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        lastPos.current = { x: e.clientX, y: e.clientY };
        const xRange = xDomain[1] - xDomain[0];
        const yRange = yDomain[1] - yDomain[0];
        const sensitivity = 0.002;
        setXDomain([xDomain[0] - dx * (xRange * sensitivity), xDomain[1] - dx * (xRange * sensitivity)]);
        setYDomain([yDomain[0] + dy * (yRange * sensitivity), yDomain[1] + dy * (yRange * sensitivity)]);
    };
    const handleMouseUp = () => { setIsPanning(false); lastPos.current = null; };

    return (
        <div className="h-full w-full relative group" ref={chartRef} onWheel={handleWheel} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp} style={{ cursor: isPanning ? 'grabbing' : 'grab' }}>
            <div className="absolute top-2 right-2 z-30 flex flex-col gap-2 bg-white/95 backdrop-blur shadow-lg rounded-xl p-2 border border-slate-200 transition-opacity opacity-0 group-hover:opacity-100 scale-90 origin-top-right">
                 <button onClick={resetView} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"><RotateCcw size={18} /></button>
                 <button onClick={() => zoomAroundCenter(0.8)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"><ZoomIn size={18} /></button>
                 <button onClick={() => zoomAroundCenter(1.2)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600"><ZoomOut size={18} /></button>
                 <div className="grid grid-cols-2 gap-1"><button onClick={() => zoomToQuadrant('TL')} className="w-8 h-8 bg-blue-100 text-blue-600 text-[10px] font-bold">Q2</button><button onClick={() => zoomToQuadrant('TR')} className="w-8 h-8 bg-emerald-100 text-emerald-600 text-[10px] font-bold">Q1</button><button onClick={() => zoomToQuadrant('BL')} className="w-8 h-8 bg-rose-100 text-rose-600 text-[10px] font-bold">Q3</button><button onClick={() => zoomToQuadrant('BR')} className="w-8 h-8 bg-orange-100 text-orange-600 text-[10px] font-bold">Q4</button></div>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 40, right: 80, bottom: 40, left: 40 }}>
                    <defs>
                        <radialGradient id="gradSweetSpot" cx="100%" cy="0%" r="100%" fx="100%" fy="0%"><stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.6} /><stop offset="100%" stopColor="#f0fdf4" stopOpacity={0.1} /></radialGradient>
                        <radialGradient id="gradGeneric" cx="0%" cy="0%" r="100%" fx="0%" fy="0%"><stop offset="0%" stopColor="#93c5fd" stopOpacity={0.5} /><stop offset="100%" stopColor="#f8fafc" stopOpacity={0.1} /></radialGradient>
                        <radialGradient id="gradAnxiety" cx="0%" cy="100%" r="100%" fx="0%" fy="100%"><stop offset="0%" stopColor="#fda4af" stopOpacity={0.5} /><stop offset="100%" stopColor="#f8fafc" stopOpacity={0.1} /></radialGradient>
                        <radialGradient id="gradMismatch" cx="100%" cy="100%" r="100%" fx="100%" fy="100%"><stop offset="0%" stopColor="#fdba74" stopOpacity={0.5} /><stop offset="100%" stopColor="#f8fafc" stopOpacity={0.1} /></radialGradient>
                    </defs>
                    <Customized component={(props: any) => { const { width, height } = props; const cx = width / 2; const cy = height / 2; return (<g className="opacity-50 pointer-events-none"><circle cx={cx} cy={cy} r={Math.min(width, height) * 0.15} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" /><circle cx={cx} cy={cy} r={Math.min(width, height) * 0.3} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" /><circle cx={cx} cy={cy} r={Math.min(width, height) * 0.45} fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" /></g>); }} />
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={true} />
                    <XAxis type="number" dataKey="x" name="Cultural Relevance" tick={false} axisLine={{ stroke: '#475569', strokeWidth: 4, markerEnd: 'url(#arrow)' }} domain={xDomain} allowDataOverflow label={{ value: 'Cultural Relevance →', position: 'bottom', fill: '#1e293b', fontSize: 18, fontWeight: '800', offset: 0 }} />
                    <YAxis type="number" dataKey="y" name="Emotional Comfort" tick={false} axisLine={{ stroke: '#475569', strokeWidth: 4 }} domain={yDomain} allowDataOverflow label={{ value: 'Emotional Comfort →', angle: -90, position: 'left', fill: '#1e293b', fontSize: 18, fontWeight: '800', offset: 10 }} />
                    <ReferenceArea x1={0} x2={5} y1={0} y2={5} fill="url(#gradAnxiety)" />
                    <ReferenceArea x1={0} x2={5} y1={5} y2={10} fill="url(#gradGeneric)" />
                    <ReferenceArea x1={5} x2={10} y1={0} y2={5} fill="url(#gradMismatch)" />
                    <ReferenceArea x1={5} x2={10} y1={5} y2={10} fill="url(#gradSweetSpot)" />
                    <ReferenceArea x1={0} x2={5} y1={0} y2={5} stroke="none"><LabelList position="center" value="Foreign / Stress" style={{ fill: '#e11d48', fontSize: 20, fontWeight: '900', opacity: 0.3, textTransform: 'uppercase' }} /></ReferenceArea>
                    <ReferenceArea x1={0} x2={5} y1={5} y2={10} stroke="none"><LabelList position="center" value="Generic / Calm" style={{ fill: '#2563eb', fontSize: 20, fontWeight: '900', opacity: 0.3, textTransform: 'uppercase' }} /></ReferenceArea>
                    <ReferenceArea x1={5} x2={10} y1={0} y2={5} stroke="none"><LabelList position="center" value="Cultural / Stress" style={{ fill: '#ea580c', fontSize: 20, fontWeight: '900', opacity: 0.3, textTransform: 'uppercase' }} /></ReferenceArea>
                    <ReferenceArea x1={5} x2={10} y1={5} y2={10} stroke="none"><LabelList position="center" value="The Blue Ocean" style={{ fill: '#059669', fontSize: 28, fontWeight: '900', opacity: 0.6, textTransform: 'uppercase' }} /></ReferenceArea>
                    <ReferenceLine x={5} stroke="#475569" strokeWidth={2} strokeDasharray="6 6" />
                    <ReferenceLine y={5} stroke="#475569" strokeWidth={2} strokeDasharray="6 6" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            const quad = getQuadrantInfo(data.x, data.y);
                            return (
                                <div className="bg-slate-900/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-slate-700 z-50 min-w-[280px] animate-in zoom-in-95 duration-200">
                                    <div className="flex items-center gap-3 mb-3"><div className={`w-4 h-4 rounded-full ${data.type === 'hero' ? 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.6)]' : 'bg-slate-400'}`}></div><p className="font-bold text-xl text-white leading-tight">{data.name}</p></div>
                                    <p className="text-sm font-medium text-slate-300 italic mb-5 leading-snug border-b border-slate-700 pb-3">"{data.desc}"</p>
                                    <div className={`p-3 rounded-xl ${quad.bg} bg-opacity-10 border border-white/10 mb-4`}><p className={`text-xs font-bold uppercase tracking-widest ${quad.color} mb-1 brightness-125`}>Strategic Zone</p><p className={`text-lg font-bold text-slate-100`}>{quad.label}</p></div>
                                    <div className="flex justify-between gap-2 text-xs font-bold uppercase tracking-widest text-slate-500"><div className="bg-slate-800 p-2 rounded flex-1 text-center">Cult: <span className="text-white text-sm">{data.x}</span></div><div className="bg-slate-800 p-2 rounded flex-1 text-center">Comf: <span className="text-white text-sm">{data.y}</span></div></div>
                                </div>
                            );
                        } return null;
                    }} />
                    <Scatter name="Competitors" data={EXPERIENCE_MATRIX_POINTS} shape={<CustomScatterShape />}>
                        {EXPERIENCE_MATRIX_POINTS.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.type === 'hero' ? '#10b981' : '#64748b'} />))}
                        <LabelList dataKey="name" position="top" offset={15} style={{ fill: '#1e293b', fontSize: '15px', fontWeight: '700', fontFamily: 'Poppins', textShadow: '0 2px 4px rgba(255,255,255,0.8)', pointerEvents: 'none' }} />
                    </Scatter>
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    );
};

export const HypothesisConstellation: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const getNodeInfo = (id: string) => {
    return HYPOTHESIS_NODES.find(n => n.id === id);
  };

  return (
    <div className="w-full h-full relative flex items-center justify-center bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-slate-800">
      {/* Starfield Background */}
      <div className="absolute inset-0 opacity-40">
        {[...Array(50)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white animate-pulse" 
                 style={{ 
                     top: `${Math.random() * 100}%`, 
                     left: `${Math.random() * 100}%`, 
                     width: `${Math.random() * 3}px`, 
                     height: `${Math.random() * 3}px`,
                     animationDuration: `${Math.random() * 5 + 2}s`
                 }}>
            </div>
        ))}
      </div>

      <svg className="w-full h-full z-10 p-12 overflow-visible">
        {/* Connecting Lines */}
        {HYPOTHESIS_LINKS.map((link, idx) => {
           const source = HYPOTHESIS_NODES.find(n => n.id === link.source);
           const target = HYPOTHESIS_NODES.find(n => n.id === link.target);
           if (!source || !target) return null;
           
           return (
             <line 
                key={idx}
                x1={`${source.x}%`} y1={`${source.y}%`}
                x2={`${target.x}%`} y2={`${target.y}%`}
                stroke={source.color === target.color ? `var(--color-${source.color}-500)` : '#64748b'}
                strokeWidth="1"
                strokeOpacity="0.4"
                strokeDasharray="4 4"
             />
           );
        })}

        {/* Nodes */}
        {HYPOTHESIS_NODES.map((node) => {
            const isHovered = hoveredNode === node.id;
            const isCore = node.type === 'core';
            
            return (
                <g 
                    key={node.id} 
                    className="cursor-pointer group transition-all duration-300"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                >
                    <circle 
                        cx={`${node.x}%`} cy={`${node.y}%`} 
                        r={isCore ? 30 : 10} 
                        fill={isCore ? `var(--color-${node.color}-500)` : '#cbd5e1'}
                        className={`transition-all duration-300 ${isCore ? 'fill-current' : ''}`}
                        style={{ fill: isCore ? undefined : isHovered ? '#fff' : '#cbd5e1' }}
                    />
                    {isCore && (
                        <>
                            <circle cx={`${node.x}%`} cy={`${node.y}%`} r={40} stroke="white" strokeWidth="1" strokeOpacity="0.3" className="animate-ping" style={{ animationDuration: '3s' }} />
                            <text x={`${node.x}%`} y={`${node.y}%`} dy={60} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" className="uppercase tracking-widest">{node.label}</text>
                        </>
                    )}
                    {!isCore && isHovered && (
                        <text x={`${node.x}%`} y={`${node.y}%`} dy={-20} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" className="bg-black/50 px-2">{node.label}</text>
                    )}
                </g>
            );
        })}
      </svg>
      
      {/* Info Panel for Hovered Node */}
      {hoveredNode && (
          <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-white animate-in slide-in-from-bottom-4">
              <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full bg-${getNodeInfo(hoveredNode)?.color}-400`}></div>
                  <h4 className="text-xl font-bold">{getNodeInfo(hoveredNode)?.label}</h4>
              </div>
          </div>
      )}
    </div>
  );
};
