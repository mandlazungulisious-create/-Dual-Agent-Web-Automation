import { GoogleGenAI, Type } from "@google/genai";
import { InteractiveElement, AgentAction, TaskPlan, MemoryEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
const MODEL_NAME = "gemini-3.1-pro-preview";

/**
 * Phase 1: Task Intake (Planning)
 */
export async function planTask(goal: string): Promise<TaskPlan> {
  const systemPrompt = `You are a Super Agent Architect (Blue Core). 
Your task is to take a high-level goal and break it down into a structured plan of subtasks.
Goal: "${goal}"`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [{ text: systemPrompt }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            goal: { type: Type.STRING },
            subtasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  description: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ['pending'] }
                },
                required: ["id", "description", "status"]
              }
            },
            priority: { type: Type.STRING, enum: ['low', 'medium', 'high'] }
          },
          required: ["goal", "subtasks", "priority"]
        }
      }
    });

    return JSON.parse(response.text) as TaskPlan;
  } catch (error) {
    console.error("Task Planning Error:", error);
    return {
      goal,
      subtasks: [{ id: "1", description: "Initialize environment", status: 'pending' }],
      priority: 'medium'
    };
  }
}

/**
 * Strategist Agent (Blue Agent)
 * Uses Gemini for complex reasoning tasks.
 */
export async function getNextAction(
  goal: string,
  elements: InteractiveElement[],
  history: string[],
  memories: MemoryEntry[]
): Promise<{ action: AgentAction; elementScores: Record<number, number> }> {
  
  const systemPrompt = `You are a high-performance web strategist (Blue Agent). 
Your task is to analyze the DOM coordinates and decide the NEXT logical action.
Goal: ${goal}
Historical context: ${history.join(" -> ")}
Shared Memory: ${JSON.stringify(memories.slice(-5))}

Instruction:
1. Assign a RELEVANCE SCORE (0.0 to 1.0) for each element in the distilled DOM.
2. Select the most logical action.
3. If the goal is met, return action type 'complete'.`;

  const distilledContext = JSON.stringify(elements);
  
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [
        { text: systemPrompt },
        { text: `Current Distilled DOM: ${distilledContext}` }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ['click', 'type', 'scroll', 'wait', 'navigate', 'complete'] },
                targetId: { type: Type.NUMBER },
                payload: { type: Type.STRING },
                url: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                reasoning: { type: Type.STRING },
                predictedNextStep: { type: Type.STRING }
              },
              required: ["type", "confidence", "reasoning"]
            },
            elementScores: {
              type: Type.OBJECT,
              additionalProperties: { type: Type.NUMBER },
              description: "Mapping element ID to relevance score (0.0 to 1.0)"
            }
          },
          required: ["action", "elementScores"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Strategist Error:", error);
    return {
      action: {
        type: 'wait',
        confidence: 0,
        reasoning: "Strategist failed to reason due to complexity. Entering wait state."
      },
      elementScores: {}
    };
  }
}
