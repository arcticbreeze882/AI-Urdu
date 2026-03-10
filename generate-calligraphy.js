export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text, style } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Please provide text for calligraphy.' });
  }

  const apiKey = process.env.OPENAI_API_KEY; // Using DALL-E for MVP

  if (!apiKey) {
    return res.status(500).json({ error: 'API key missing in Vercel Environment.' });
  }

  const prompt = `A masterpiece of traditional Islamic Arabic/Urdu calligraphy writing the text '${text}'. The style should be ${style || 'Thuluth'}. High quality, intricate details, premium gold and emerald green colors, hyper-realistic, volumetric lighting, stunning digital art.`;

  try {
    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'dall-e-3',
        prompt: prompt,
        n: 1,
        size: '1024x1024'
      }),
    });

    if (!response.ok) {
        throw new Error(`API HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const imageUrl = data.data[0].url;

    return res.status(200).json({ success: true, image_url: imageUrl });

  } catch (error) {
    console.error('Calligraphy Error:', error);
    return res.status(500).json({ error: 'Failed to generate calligraphy image.', details: error.message });
  }
}
