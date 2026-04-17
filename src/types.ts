/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Point {
  x: number;
  y: number;
}

export interface InteractiveElement {
  id: number;
  tag: string;
  text: string;
  placeholder: string;
  gridPos: Point;
  isVisible: boolean;
  score?: number; // Phase 7: Element Scoring
}

export interface Subtask {
  id: string;
  description: string;
  status: 'pending' | 'active' | 'completed' | 'failed';
}

export interface TaskPlan {
  goal: string;
  subtasks: Subtask[];
  priority: 'low' | 'medium' | 'high';
}

export interface MemoryEntry {
  action: string;
  result: 'success' | 'failure';
  reasoning: string;
  timestamp: string;
}

export interface AgentAction {
  type: 'click' | 'type' | 'scroll' | 'wait' | 'navigate' | 'complete';
  targetId?: number;
  payload?: string;
  url?: string;
  confidence: number;
  reasoning: string;
  predictedNextStep?: string;
}

export interface LogEntry {
  timestamp: string;
  agent: 'BLUE' | 'RED' | 'SYSTEM' | 'MEMORY';
  message: string;
  level: 'info' | 'warn' | 'error' | 'success';
}
