
import { GoogleGenAI, Type } from "@google/genai";
import { ScamDetectionResult, Persona, Message, ScammerIntel, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const detectScam = async (content: string, lang: Language): Promise<ScamDetectionResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following message for scam signs. Language: ${lang === 'hi' ? 'Hindi/Hinglish' : 'English'}.
      Content: "${content}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isScam: { type: Type.BOOLEAN },
            type: { type: Type.STRING },
            riskLevel: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            explanation: { type: Type.STRING },
            extractedUrls: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["isScam", "type", "riskLevel", "confidence", "explanation"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as ScamDetectionResult;
  } catch (error) {
    console.error("Scam detection failed:", error);
    throw error;
  }
};

export const generateAgentResponse = async (
  persona: Persona,
  history: Message[],
  scammerMessage: string,
  lang: Language
): Promise<{ reply: string; extractedIntel: Partial<ScammerIntel> }> => {
  const historyText = history.map(m => `${m.role === 'agent' ? 'AI Persona' : 'Scammer'}: ${m.content}`).join("\n");
  
  const systemInstruction = `
    You are an AI Honeypot Agent acting as a ${persona.type}.
    Role Description: ${persona.description}
    Specific Traits: ${persona.traits.join(", ")}
    Current Language: ${lang === 'hi' ? 'Hindi (colloquial/Hinglish)' : 'English'}
    
    CRITICAL RULES:
    1. DO NOT sound like an AI. Sound like a real person. Use typos, natural pauses, and informal language.
    2. NEVER REPEAT the same sentence or phrase. Be original in every reply.
    3. If the user is in Hindi mode, use natural conversational Hindi/Hinglish (e.g., "Arre sir, mujhe samajh nahi aa raha", "Ek minute rukiye").
    4. Act slow, confused, and waste the scammer's time. 
    5. NEVER give real data.
    
    OUTPUT FORMAT: Return a JSON object with 'reply' and 'extractedIntel'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `History:\n${historyText}\nScammer said: "${scammerMessage}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            extractedIntel: {
              type: Type.OBJECT,
              properties: {
                phoneNumbers: { type: Type.ARRAY, items: { type: Type.STRING } },
                upiIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                bankAccounts: { type: Type.ARRAY, items: { type: Type.STRING } },
                phishingUrls: { type: Type.ARRAY, items: { type: Type.STRING } },
                requestedAction: { type: Type.STRING }
              }
            }
          },
          required: ["reply", "extractedIntel"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Agent response generation failed:", error);
    throw error;
  }
};
