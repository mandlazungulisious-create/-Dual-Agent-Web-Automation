import React from 'react';
import { motion } from 'motion/react';
import { Point, InteractiveElement } from '../types';
import { MousePointer2, ExternalLink } from 'lucide-react';

interface ViewportProps {
  elements: InteractiveElement[];
  mousePos: Point;
  targetId: number | null;
  onElementsMount: (els: HTMLElement[]) => void;
}

export function Viewport({ elements, mousePos, targetId, onElementsMount }: ViewportProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (containerRef.current) {
      const interactiveEls = Array.from(containerRef.current.querySelectorAll('.interactive')) as HTMLElement[];
      onElementsMount(interactiveEls);
    }
  }, [onElementsMount]);

  return (
    <div className="relative flex-1 bg-bg p-1 overflow-hidden h-full flex flex-col">
       <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-surface">
        <span className="font-serif italic text-xs text-ink-dim">LIVE EXECUTION GRID</span>
        <span className="font-mono font-bold text-xs text-red-agent">TRUSTED_EVENT: TRUE</span>
      </div>

      <div className="flex-1 relative grid-pattern flex items-center justify-center p-8 overflow-hidden">
        {/* Hardware-styled Browser Window */}
        <div className="w-full max-w-4xl h-[90%] bg-[#fafafa] rounded shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-line overflow-hidden flex flex-col">
          {/* Hardware Top Bar */}
          <div className="h-8 bg-[#e5e5e5] border-b border-[#ccc] flex items-center px-4 gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-[#ccc]" />
              <div className="w-2 h-2 rounded-full bg-[#ccc]" />
              <div className="w-2 h-2 rounded-full bg-[#ccc]" />
            </div>
            <div className="flex-1 bg-white rounded border border-[#ddd] h-5 px-3 flex items-center gap-2">
              <span className="text-[9px] text-gray-400 font-mono tracking-tighter">HTTPS://RESEARCH-PORTAL.INTERNAL</span>
            </div>
          </div>

            {/* Browser Canvas */}
          <div ref={containerRef} className="flex-1 relative p-10 overflow-y-auto">
            <div className="max-w-2xl mx-auto space-y-10 py-4">
              {/* Element Coordinate Markers (Grid System - Phase 3) */}
              {elements.map((el) => (
                <div 
                  key={`marker-${el.id}`}
                  className="absolute pointer-events-none border border-blue-agent/10 flex items-center justify-center"
                  style={{
                    left: `${el.gridPos.x}%`,
                    top: `${el.gridPos.y}%`,
                    width: '30px',
                    height: '30px',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <span className="text-[6px] font-mono text-blue-agent/40 bg-bg/80 px-1">
                    {Math.round(el.gridPos.x)},{Math.round(el.gridPos.y)}
                  </span>
                  
                  {/* Phase 7: Relevance Score Indicator */}
                  {el.score !== undefined && el.score > 0.1 && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                       <div 
                        className="h-1 bg-blue-agent transition-all duration-500" 
                        style={{ width: `${el.score * 20}px`, opacity: el.score }}
                       />
                       <span className="text-[5px] font-bold text-blue-agent bg-bg/90 border border-blue-agent/20 p-0.5 mt-0.5">
                         REL: {Math.round(el.score * 100)}
                       </span>
                    </div>
                  )}
                </div>
              ))}

              <header className="space-y-4">
                <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic font-serif">Research Node Alpha</h1>
                <div className="h-1 w-20 bg-blue-agent"></div>
                <p className="text-gray-500 text-sm font-medium leading-relaxed">
                  Terminal access for decentralized genome sequence verification and node synchronization.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 border border-gray-200 rounded-sm bg-gray-50/50 space-y-3">
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cluster 01</h3>
                    <button className="interactive w-full py-2 bg-blue-600 text-white text-xs rounded-sm hover:bg-blue-700 transition-colors font-bold uppercase tracking-widest">
                      Analyze Node Cluster
                    </button>
                  </div>
                  <div className="p-5 border border-gray-200 rounded-sm bg-gray-50/50 space-y-3">
                    <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Archive 09</h3>
                    <button className="interactive w-full py-2 bg-red-600 text-white text-xs rounded-sm hover:bg-red-700 transition-colors font-bold uppercase tracking-widest">
                      Fetch Genome Map
                    </button>
                  </div>
                </div>
              </header>

              <section className="bg-white p-6 border border-gray-100 space-y-4">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Query Layer</h2>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="RESEARCH_ID_..." 
                    className="interactive w-full p-3 border border-gray-200 rounded-sm text-xs focus:border-blue-500 outline-none font-mono"
                  />
                  <button className="interactive w-full py-3 bg-gray-900 text-white text-xs font-black uppercase tracking-widest hover:bg-black transition-colors">
                    Execute Search
                  </button>
                </div>
              </section>
            </div>

            {/* Target Highlight */}
            {targetId !== null && (
               <motion.div 
                 className="absolute z-50 pointer-events-none rounded-sm border-2 border-red-agent bg-red-agent/10"
                 initial={false}
                 animate={{
                   left: elements[targetId]?.gridPos.x + '%',
                   top: elements[targetId]?.gridPos.y + '%',
                   width: 150,
                   height: 35,
                   x: '-50%',
                   y: '-50%'
                 }}
               />
            )}

            {/* Mouse Ghost (Red Agent) */}
            <motion.div
              className="absolute z-[100] pointer-events-none"
              initial={false}
              animate={{
                left: `${mousePos.x}%`,
                top: `${mousePos.y}%`,
              }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
               <div className="relative">
                  <div className="absolute top-0 left-0 w-4 h-4 rounded-full border border-red-agent animate-ping opacity-40" />
                  <div className="w-1 h-1 bg-red-agent rounded-full shadow-[0_0_10px_red]" />
                  <div className="absolute top-3 left-3 bg-black/90 text-[8px] font-mono text-white p-1 rounded-sm border border-line whitespace-nowrap">
                     EXECUTOR(X:{Math.round(mousePos.x)}, Y:{Math.round(mousePos.y)})
                  </div>
               </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Physics Info */}
        <div className="absolute bottom-6 right-6 bg-surface/90 border border-line p-3 font-mono text-[9px] text-ink-dim z-50">
          <div>PHYSICS: BEZIER_CURVE</div>
          <div>VELOCITY: 1.2px/ms</div>
          <div>JITTER: 0.02%</div>
        </div>
      </div>
    </div>
  );
}
