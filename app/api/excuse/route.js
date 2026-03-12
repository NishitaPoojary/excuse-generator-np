import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {

    const { situation, target } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const prompt = `
You generate funny Gen Z style excuses.

Return ONLY valid JSON in this format:

{
  "excuse": "string",
  "score": number between 1 and 10
}

Situation: ${situation}
Target: ${target}

The excuse should sound Gen Z but still make sense.
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const data = JSON.parse(text);

    return Response.json(data);

  } catch (error) {

    console.error("API error:", error);

    return Response.json(
      { error: "Failed to cook up excuse right now fr fr." },
      { status: 500 }
    );
  }
}