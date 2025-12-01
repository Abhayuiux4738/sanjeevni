
import React, { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { COGNITIVE_CHART_DATA } from '../constants';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-2xl p-6 z-50 min-w-[260px] animate-in zoom-in-95 duration-200">
        <p className="font-bold text-slate-900 mb-4 text-lg pb-3 border-b border-slate-100">{label}</p>
        <div className="space-y-4">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                 <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: entry.stroke }}></div>
                 <span className="text-slate-600 font-bold text-base">{entry.name}</span>
              </div>
              <span className="font-mono font-bold text-slate-800 text-xl">
                {entry.value}<span className="text-slate-400 text-sm ml-1 font-sans font-medium">/ 5</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const CognitiveRadarChart: React.FC = () => {
  const [hoveredRadar, setHoveredRadar] = useState<string | null>(null);

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={COGNITIVE_CHART_DATA}>
          
          <defs>
            {/* Healthy Gradient - Emerald */}
            <radialGradient id="gradHealthy" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={0.6} />
            </radialGradient>
            
            {/* Mild AD Gradient - Amber */}
            <radialGradient id="gradMild" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.6} />
            </radialGradient>
            
            {/* Moderate AD Gradient - Red */}
            <radialGradient id="gradModerate" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#EF4444" stopOpacity={0.75} />
            </radialGradient>

            {/* Glow Filter for Hover State */}
            <filter id="radarGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Circular Grid Lines for organic feel */}
          <PolarGrid gridType="circle" stroke="#cbd5e1" strokeWidth={1.5} strokeDasharray="4 4" />
          
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#1e293b', fontSize: 16, fontWeight: 700, fontFamily: 'Poppins' }}
          />
          
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 5]} 
            tickCount={6}
            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
            axisLine={false}
            stroke="#94a3b8" 
          />
          
          {/* Healthy Baseline - Animates First */}
          <Radar
            name="Healthy Aging"
            dataKey="healthy"
            stroke="#10B981"
            strokeWidth={hoveredRadar === 'Healthy Aging' ? 5 : 3}
            fill="url(#gradHealthy)"
            fillOpacity={hoveredRadar === 'Healthy Aging' ? 0.8 : 0.5}
            isAnimationActive={true}
            animationDuration={1500}
            animationBegin={0}
            animationEasing="ease-out"
            onMouseEnter={() => setHoveredRadar('Healthy Aging')}
            onMouseLeave={() => setHoveredRadar(null)}
            style={{ 
              filter: hoveredRadar === 'Healthy Aging' ? 'url(#radarGlow)' : 'none',
              transform: hoveredRadar === 'Healthy Aging' ? 'scale(1.02)' : 'scale(1)',
              transformOrigin: 'center center',
              transition: 'all 0.3s ease'
            }}
          />
          
          {/* Mild AD - Animates Second */}
          <Radar
            name="Mild AD"
            dataKey="mild"
            stroke="#F59E0B"
            strokeWidth={hoveredRadar === 'Mild AD' ? 5 : 3}
            fill="url(#gradMild)"
            fillOpacity={hoveredRadar === 'Mild AD' ? 0.8 : 0.5}
            isAnimationActive={true}
            animationDuration={1500}
            animationBegin={600}
            animationEasing="ease-out"
            onMouseEnter={() => setHoveredRadar('Mild AD')}
            onMouseLeave={() => setHoveredRadar(null)}
            style={{ 
              filter: hoveredRadar === 'Mild AD' ? 'url(#radarGlow)' : 'none',
              transform: hoveredRadar === 'Mild AD' ? 'scale(1.02)' : 'scale(1)',
              transformOrigin: 'center center',
              transition: 'all 0.3s ease'
            }}
          />

          {/* Moderate AD - Animates Last */}
          <Radar
            name="Moderate AD"
            dataKey="moderate"
            stroke="#EF4444"
            strokeWidth={hoveredRadar === 'Moderate AD' ? 5 : 3}
            fill="url(#gradModerate)"
            fillOpacity={hoveredRadar === 'Moderate AD' ? 0.9 : 0.6}
            isAnimationActive={true}
            animationDuration={1500}
            animationBegin={1200}
            animationEasing="ease-out"
            onMouseEnter={() => setHoveredRadar('Moderate AD')}
            onMouseLeave={() => setHoveredRadar(null)}
            style={{ 
              filter: hoveredRadar === 'Moderate AD' ? 'url(#radarGlow)' : 'none',
              transform: hoveredRadar === 'Moderate AD' ? 'scale(1.02)' : 'scale(1)',
              transformOrigin: 'center center',
              transition: 'all 0.3s ease'
            }}
          />
          
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ stroke: '#94a3b8', strokeWidth: 2, strokeDasharray: '4 4' }} 
          />
          
          <Legend 
             wrapperStyle={{ paddingTop: '20px', fontFamily: 'Poppins' }}
             iconType="circle"
             iconSize={14}
             align="center"
             verticalAlign="bottom"
             formatter={(value, entry: any) => (
               <span 
                 className={`text-slate-600 font-bold text-sm ml-2 mr-6 uppercase tracking-wide transition-colors cursor-default ${
                   hoveredRadar === value ? 'text-slate-900 scale-110' : ''
                 }`}
               >
                 {value}
               </span>
             )}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CognitiveRadarChart;
