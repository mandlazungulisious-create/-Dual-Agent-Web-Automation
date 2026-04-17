import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Brain, Terminal, ChevronRight } from 'lucide-react';
import { LogEntry } from '../types';

interface AgentStatusProps {
  logs: LogEntry[];
  currentGoal: string;
}

export function AgentStatus({ logs, currentGoal }: AgentStatusProps) {
  return (
    <div className="flex flex-col bg-bg border-r border-line w-full shrink-0 h-1/2">
      <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-surface">
        <span className="font-serif italic text-xs text-ink-dim">BLUE AGENT: STRATEGIST</span>
        <span className="font-mono font-bold text-xs text-blue-agent">GEMINI-3.1</span>
      </div>

      <div className="p-4 border-b border-line bg-bg">
        <div className="card-custom mb-2">
          <div className="text-[10px] uppercase tracking-widest text-ink-dim mb-2 font-sans font-bold">Current Objective</div>
          <div className="text-xs text-ink italic font-serif leading-relaxed">{currentGoal || "Awaiting target..."}</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto font-mono scrollbar-hide">
        <AnimatePresence initial={false}>
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group border-b border-line px-4 py-2 text-[11px] transition-colors hover:bg-surface"
            >
              <div className="flex justify-between mb-1">
                <span className={`font-bold ${
                  log.agent === 'BLUE' ? 'text-blue-agent' : 
                  log.agent === 'RED' ? 'text-red-agent' : 'text-green-500'
                }`}>
                  [{log.agent}]
                </span>
                <span className="text-ink-dim text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">
                  {log.timestamp}
                </span>
              </div>
              <p className="text-ink opacity-90 leading-normal">{log.message}</p>
            </motion.div>
          )).reverse()}
        </AnimatePresence>
      </div>

      <style>{`
        .card-custom {
          background: var(--color-surface);
          border: 1px solid var(--color-line);
          padding: 12px;
          border-radius: 4px;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
