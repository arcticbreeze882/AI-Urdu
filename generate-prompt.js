export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Please provide text in Urdu.' });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'OpenAI API key missing in Vercel Environment.' });
  }

  const system_prompt = "You are an expert AI prompt engineer specializing in Midjourney and DALL-E 3. The user will provide a description in URDU. You must translate it and expand it into a highly detailed, professional English prompt optimized for AI image generation. Include aesthetic keywords, lighting, camera angles, and high resolution tags.";

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o', // or gpt-3.5-turbo
        messages: [
          { role: 'system', content: system_prompt },
          { role: 'user', content: `Urdu Description: ${text}` },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
        throw new Error(`OpenAI HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const generatedPrompt = data.choices[0].message.content.trim();

    return res.status(200).json({ success: true, prompt: generatedPrompt });

  } catch (error) {
    console.error('OpenAI Error:', error);
    return res.status(500).json({ error: 'Failed to generate prompt via OpenAI API.', details: error.message });
  }
}
