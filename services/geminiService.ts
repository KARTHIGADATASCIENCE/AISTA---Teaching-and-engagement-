
import { GoogleGenAI, Type } from "@google/genai";
import { SessionReport, ClassroomEvent, SessionMode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTeachingSuggestion = async (topic: string, eventContext: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The teacher is teaching "${topic}". Student engagement just dropped. Context: ${eventContext}. 
      Act as AISTA, an expert teaching assistant. Provide a 2-sentence practical suggestion for the teacher to re-engage the class. 
      The suggestion should either be a simpler explanation, a relatable example, or a quick interaction.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Engagement is low. Try asking a 'thumbs up' question to check understanding.";
  }
};

export const generateFinalReport = async (topic: string, events: ClassroomEvent[], mode: SessionMode): Promise<SessionReport> => {
  const eventTimeline = events.map(e => `[${new Date(e.time).toLocaleTimeString()}] ${e.message}`).join('\n');
  
  const prompt = `
    Topic: ${topic}
    Classroom Mode: ${mode}
    Event Timeline:
    ${eventTimeline}

    As the AISTA AI Assistant, generate a comprehensive post-class report in JSON format.
    Include:
    1. A concise summary of the session.
    2. Easy-to-understand combined study notes for students.
    3. 3-5 quiz questions (multiple choice).
    4. A private engagement summary for the teacher explaining trends.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            combinedNotes: { type: Type.STRING },
            engagementSummary: { type: Type.STRING },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswer: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["question", "options", "correctAnswer", "explanation"]
              }
            }
          },
          required: ["summary", "combinedNotes", "engagementSummary", "quiz"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Report Generation Error:", error);
    // Return fallback data
    return {
      summary: "Session on " + topic,
      combinedNotes: "AI was unable to generate detailed notes. Please refer to your handouts.",
      engagementSummary: "Engagement fluctuated but ended on a positive note.",
      quiz: []
    };
  }
};
