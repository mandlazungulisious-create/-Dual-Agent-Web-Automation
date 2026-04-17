import React from 'react';
import { LogEntry, MemoryEntry } from '../types';

interface RedAgentPanelProps {
  logs: LogEntry[];
  memories: MemoryEntry[];
}

export function RedAgentPanel({ logs, memories }: RedAgentPanelProps) {
  const lastRedLog = [...logs].reverse().find(l => l.agent === 'RED');

  return (
    <div className="flex flex-col h-full bg-bg border-l border-line w-[300px] shrink-0">
      <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-surface">
        <span className="font-serif italic text-xs text-ink-dim">RED AGENT: EXECUTOR</span>
        <span className="font-mono font-bold text-xs text-red-agent">CHROME_DBG_V3</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        <div className="card">
          <div className="card-title text-[8px] opacity-40">PHASE 5: ACTION_QUEUE</div>
          <div className="font-mono text-[10px] space-y-2 leading-tight">
            {lastRedLog ? (
              <>
                <div className="text-red-agent animate-pulse">▶ {lastRedLog.message}</div>
                <div className="opacity-40">NEXT: BUFFER_FLUSH...</div>
              </>
            ) : (
              <div className="opacity-40 italic font-medium">IDLE_STATE</div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-title text-[8px] opacity-40">PHASE 10: SELF_LEARNING</div>
          <div className="font-mono text-xs text-red-agent">ENTROPY: 0.0021</div>
          <div className="h-1 w-full bg-line mt-2">
            <div className="h-full bg-red-agent" style={{ width: '42%' }} />
          </div>
        </div>

        {/* Phase 6: Memory System */}
        <div className="flex flex-col flex-1 min-h-0">
          <div className="card-title mb-2 flex items-center justify-between">
            <span>PHASE 6: SHARED_MEMORY</span>
            <span className="text-[8px] text-zinc-600">LRU_CACHED</span>
          </div>
          <div className="space-y-1 overflow-y-auto pr-1">
             {memories.length > 0 ? memories.slice().reverse().map((m, i) => (
               <div key={i} className="p-2 border border-line bg-surface/20 text-[9px] font-mono group">
                  <div className="flex justify-between mb-1">
                    <span className={m.result === 'success' ? 'text-green-500' : 'text-red-agent'}>
                      {m.action.toUpperCase()}
                    </span>
                    <span className="text-[8px] opacity-40">@{new Date(m.timestamp).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' })}</span>
                  </div>
                  <div className="text-ink-dim truncate group-hover:whitespace-normal group-hover:break-words">
                    {m.reasoning}
                  </div>
               </div>
             )) : (
               <div className="text-[9px] font-mono text-ink-dim opacity-40 text-center py-6 border border-dashed border-line">
                 NULL_MEMORY_BUFFER
               </div>
             )}
          </div>
        </div>

        <div className="card">
          <div className="card-title text-[8px] opacity-40">SYNC_STATUS</div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-mono text-[9px] text-green-500 uppercase tracking-tighter">TRUSTED_LINK_ACTIVE</span>
          </div>
        </div>
      </div>

      <style>{`
        .card {
          background: var(--color-surface);
          border: 1px solid var(--color-line);
          padding: 12px;
          border-radius: 4px;
        }
        .card-title {
          font-family: var(--font-sans);
          font-size: 10px;
          text-transform: uppercase;
          color: var(--color-ink-dim);
          margin-bottom: 8px;
          font-weight: bold;
          letter-spacing: 1px;
        }
      `}</style>
    </div>
  );
}
