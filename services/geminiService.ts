import { GoogleGenAI } from "@google/genai";

const getApiKey = () => {
  return process.env.API_KEY || process.env.GEMINI_API_KEY || '';
};

let ai: GoogleGenAI | null = null;

const getAiClient = () => {
  if (ai) return ai;
  const apiKey = getApiKey();
  if (!apiKey) return null;
  ai = new GoogleGenAI({ apiKey });
  return ai;
};

export const getAcademicAssistance = async (prompt: string, contextData?: string): Promise<string> => {
  const client = getAiClient();

  if (!client) {
    return "API Key is missing. Please set the GEMINI_API_KEY environment variable in your .env file or vite config.";
  }

  try {
    const systemInstruction = `You are CampusSync AI, a helpful academic assistant for university students. 
    You are helpful, encouraging, and concise. 
    You can help with explaining concepts, organizing study schedules, and giving advice on academic stress.
    
    Current User Context:
    ${contextData || 'No specific academic data provided.'}
    
    If the user asks about their specific data (like attendance), use the context provided to answer.
    Always structure your answers clearly with bullet points if necessary.`;

    const response = await client.models.generateContent({
      model: 'gemini-2.0-flash',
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
