import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getAcademicAssistance = async (prompt: string, contextData?: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please set the REACT_APP_GEMINI_API_KEY environment variable.";
  }

  try {
    const systemInstruction = `You are CampusSync AI, a helpful academic assistant for university students. 
    You are helpful, encouraging, and concise. 
    You can help with explaining concepts, organizing study schedules, and giving advice on academic stress.
    
    Current User Context:
    ${contextData || 'No specific academic data provided.'}
    
    If the user asks about their specific data (like attendance), use the context provided to answer.
    Always structure your answers clearly with bullet points if necessary.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while trying to help. Please try again later.";
  }
};