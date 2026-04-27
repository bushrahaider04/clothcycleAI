import { AIAnalysisResult } from "../types";

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

export async function analyzeClothingImageWithGroq(base64Image: string, mimeType: string): Promise<AIAnalysisResult> {
  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not configured.');
  }

  const prompt = `Analyze this clothing image and provide details for a redistribution platform. 
  Return a JSON object with the following structure:
  {
    "type": "shirt" | "pants" | "jacket" | "shoes" | "dress" | "other",
    "color": "string",
    "condition": "new" | "good" | "fair" | "poor",
    "suggestedTags": ["tag1", "tag2"],
    "description": "string"
  }
  
  Only return the JSON. No markdown formatting.`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.2-11b-vision-preview',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" }
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(`Groq API error: ${response.status} ${JSON.stringify(errData)}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  
  return JSON.parse(content || '{}') as AIAnalysisResult;
}
