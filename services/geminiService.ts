
import { GoogleGenAI, Type } from "@google/genai";
import { ConsistencyCheckResult } from '../types';

/**
 * Service to analyze consistency between credit-approved terms and draft legal documentation.
 */
export const analyzeConsistency = async (
  approvedTerms: string,
  draftDocText: string
): Promise<ConsistencyCheckResult[]> => {
  try {
    // Initialize the Gemini client within the scope of the request to ensure up-to-date environment variables
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are a Senior VP of Lending Fulfillment Operations specializing in Loan IQ setup and complex syndicated debt.
        
        TASK: Compare the "Golden Source Snapshot" (Credit Approved Terms) against the "Draft Facility Agreement".
        
        CRITICAL OPERATIONAL RULES:
        1. LOAN IQ READINESS: Ensure margin, maturity, and amortization codes align with structured data requirements.
        2. BREAK PREVENTION: Identify any terms that will cause interest calculation breaks or notice failures if booked as written (e.g., SOFR Floor mismatches).
        3. ENFORCEABILITY: Covenants must match approved wording exactly to avoid downstream servicing ambiguity.
        
        Golden Source Terms:
        ${approvedTerms}

        Draft Document Text:
        ${draftDocText}
        
        Output MUST be a JSON array. Each finding must include a "match" boolean and a "severity" (Critical/Major/Minor).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              term: { type: Type.STRING, description: "The specific clause or financial attribute being checked." },
              approvedValue: { type: Type.STRING, description: "Value from the credit-approved Golden Source." },
              draftValue: { type: Type.STRING, description: "Value found in the draft legal document." },
              match: { type: Type.BOOLEAN, description: "True if values align perfectly." },
              severity: { type: Type.STRING, enum: ["Critical", "Major", "Minor"] },
              notes: { type: Type.STRING, description: "Operational impact if mis-booked in Loan IQ (e.g. Break Type)." }
            },
            required: ["term", "approvedValue", "draftValue", "match", "severity"]
          }
        }
      }
    });

    // Directly access the .text property of GenerateContentResponse
    const resultText = response.text;
    if (resultText) {
      return JSON.parse(resultText.trim()) as ConsistencyCheckResult[];
    }
    return [];
  } catch (error) {
    console.error("Fulfillment Intelligence Audit Failed:", error);
    throw error;
  }
};
