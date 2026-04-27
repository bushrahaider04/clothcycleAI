import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function analyzeClothingImage(base64Image: string, mimeType: string): Promise<AIAnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analyze this clothing image and provide details for a redistribution platform. 
  Detect the type of garment, the primary color, the apparent condition (new, good, fair, poor), 
  and provide a brief description. Also suggest relevant tags (e.g., winter, kids, formal).`;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Image,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            enum: ['shirt', 'pants', 'jacket', 'shoes', 'dress', 'other'],
            description: "The type of clothing garment",
          },
          color: {
            type: Type.STRING,
            description: "The primary color of the garment",
          },
          condition: {
            type: Type.STRING,
            enum: ['new', 'good', 'fair', 'poor'],
            description: "The apparent condition of the garment",
          },
          suggestedTags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Relevant tags for categorization",
          },
          description: {
            type: Type.STRING,
            description: "A short, descriptive summary of the item",
          },
        },
        required: ["type", "color", "condition", "suggestedTags", "description"],
      },
    },
  });

  const result = JSON.parse(response.text || '{}');
  return result as AIAnalysisResult;
}
