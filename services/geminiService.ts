
import { GoogleGenAI, Type } from "@google/genai";
import { SearchParams, LegalRightsData } from "../types";

export const fetchLegalRights = async (params: SearchParams): Promise<LegalRightsData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Provide a comprehensive but concise guide for a driver in the USA regarding their rights and police obligations during a traffic stop.
    
    Context:
    - State: ${params.state}
    - City/Area: ${params.city}
    - Jurisdiction Type: ${params.jurisdiction}
    - Is Commercial/Truck Driver: ${params.isCommercialDriver ? 'Yes (Include DOT/FMCSA specific rules)' : 'No'}

    The information must include:
    1. Short summary of authority (Who is this agency and what is their reach?).
    2. Police Obligations (What the officer MUST do - ID themselves, state reason, etc.).
    3. Driver Rights (4th Amendment, 5th Amendment, specific state protections).
    4. Constitutional References (Specific amendments applying here).
    5. Commercial Driver Notes (If applicable, mention ELD, inspection rights, weigh stations).
    6. Specific Laws/Codes (e.g., Texas Penal Code, CA Vehicle Code).
    7. Jurisdiction Nuances (Differences between a Sheriff and a Tribal Officer in this specific area).

    Output must be accurate, neutral, and helpful for a driver to operate within the law.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          policeObligations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          driverRights: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          constitutionalReferences: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          commercialDriverNotes: { type: Type.STRING },
          specificLaws: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          jurisdictionNuances: { type: Type.STRING }
        },
        required: ["summary", "policeObligations", "driverRights", "constitutionalReferences", "jurisdictionNuances"]
      }
    }
  });

  return JSON.parse(response.text);
};
