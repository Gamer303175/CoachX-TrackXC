import { GoogleGenAI } from "@google/genai";
import { Result, Meet } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the API_KEY should be set.
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generatePerformanceSummary = async (
  athleteName: string,
  results: Result[],
  meets: Meet[],
): Promise<string> => {
  if (!API_KEY) {
    return "API Key is not configured. Please set the API_KEY environment variable.";
  }

  if (results.length === 0) {
    return "No results available to generate a summary.";
  }

  const meetsMap = new Map(meets.map(m => [m.id, m]));

  const resultsText = results
    .map(result => {
      const meet = meetsMap.get(result.meetId);
      if (!meet) return null;
      const formattedDate = new Date(meet.date).toLocaleDateString(undefined, { timeZone: 'UTC' });
      return `- ${result.event} at ${meet.name} on ${formattedDate}: ${result.mark}`;
    })
    .filter(Boolean)
    .join('\n');

  const prompt = `
    You are an expert and encouraging track and cross country coach.
    Analyze the following results for an athlete named ${athleteName}.
    Provide a brief, motivational performance summary written in markdown format.
    
    Start with a positive opening statement.
    Then, in a "Highlights" section, list 2-3 key strengths or standout performances as bullet points.
    Next, in a "Focus Area" section, suggest one constructive area for improvement or a next goal to strive for.
    End with a confidence-boosting closing remark.
    Keep the entire summary concise and positive.

    Athlete's Results:
    ${resultsText}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating performance summary:", error);
    return "There was an error generating the performance summary. Please try again later.";
  }
};