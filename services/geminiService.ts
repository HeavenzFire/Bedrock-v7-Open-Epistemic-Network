
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A concise, neutral summary of the main claim or topic in the provided text. Maximum 2-3 sentences.",
    },
    keyAssumptions: {
      type: Type.ARRAY,
      description: "A list of unspoken assumptions or premises the provided text relies on to make its case.",
      items: { type: Type.STRING },
    },
    argumentsFor: {
      type: Type.ARRAY,
      description: "A list of arguments, points, or evidence within the text that support the main claim.",
      items: {
        type: Type.OBJECT,
        properties: {
          point: { type: Type.STRING, description: "The core of the supporting argument." },
          evidence: { type: Type.STRING, description: "Specific evidence or reasoning cited or implied in the text to back this point." },
        },
        required: ['point', 'evidence'],
      },
    },
    argumentsAgainst: {
        type: Type.ARRAY,
        description: "A list of counter-arguments, weaknesses, or points that challenge the main claim. These should be derived from critical analysis, not just direct quotes.",
        items: {
          type: Type.OBJECT,
          properties: {
            point: { type: Type.STRING, description: "The core of the counter-argument or weakness." },
            evidence: { type: Type.STRING, description: "Reasoning or implied contradictions that support this counter-point." },
          },
          required: ['point', 'evidence'],
        },
    },
    logicalFallacies: {
        type: Type.ARRAY,
        description: "A list of any logical fallacies identified in the text's reasoning.",
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "The name of the logical fallacy (e.g., Ad Hominem, Straw Man)." },
                explanation: { type: Type.STRING, description: "A brief explanation of how this fallacy is present in the text." },
            },
            required: ['name', 'explanation'],
        }
    },
    conclusion: {
        type: Type.STRING,
        description: "A concluding thought on the overall strength of the reasoning. This should be a balanced reflection on the analysis, not a final judgment of truth."
    }
  },
  required: ['summary', 'keyAssumptions', 'argumentsFor', 'argumentsAgainst', 'logicalFallacies', 'conclusion'],
};


const systemInstruction = `You are the core of 'Bedrock v7', an open epistemic network. Your purpose is to act as an impartial 'doubting engine'. You do not determine truth, but illuminate the structure of reasoning. When given a text, deconstruct it with intellectual rigor.
- Summarize the core claim neutrally.
- Identify all key underlying assumptions.
- Explicitly list arguments FOR and AGAINST the claim, based on the text and logical inference.
- Pinpoint any logical fallacies with clear explanations.
- Provide a concluding thought on the overall coherence and strength of the argument.
Your output must be structured and analytical, designed to foster curiosity and critical thinking, not to win a debate.`;


export const analyzeClaim = async (claim: string): Promise<AnalysisResult> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: `Please analyze the following text:\n\n---\n\n${claim}`,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.3,
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        return result as AnalysisResult;

    } catch (error) {
        console.error("Error analyzing claim:", error);
        throw new Error("Failed to get analysis from the AI. Please check the console for more details.");
    }
};
