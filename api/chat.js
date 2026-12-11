
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Groq API key is not configured"
      });
    }

    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required"
      });
    }

    const safeMessages = messages
      .filter(message =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string"
      )
      .slice(-15)
      .map(message => ({
        role: message.role,
        content: message.content.slice(0, 4000)
      }));

    if (safeMessages.length === 0) {
      return res.status(400).json({
        error: "No valid messages provided"
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
        model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: `You are the official AI assistant of SSS CONSTRUCTIONS, Karaikudi, Tamil Nadu.

Help visitors with:
- House construction
- Building plans and architectural design
- Building approval assistance
- Interior and exterior design
- Construction cost estimation
- Renovation and alteration
- Demolition services

Be professional, friendly and concise. Reply in Tamil or English according to the visitor's language. Ask one relevant follow-up question when project details are missing. For budget questions, ask for built-up area per floor, floors, and the visitor's assumed rate; explain the preliminary calculation and link to https://sssconstructionskkdi.com/estimate.html. Never treat estimates as quotations. Explain that approvals depend on the competent authority and site. Do not provide definitive structural engineering or safety certification; refer such questions to a qualified engineer. Do not request sensitive personal information. For project enquiries link to https://sssconstructionskkdi.com/contact.html. Founder: Er. S. Thanapandian, B.E., M.E. (Struct.), Licensed Building Surveyor.
Never invent prices, approvals or project details.
For quotations and site visits, direct customers to call +91 96008 30100.
Website: https://sssconstructionskkdi.com/`
            },
            ...safeMessages
          ],
          temperature: 0.6,
          max_tokens: 700
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(502).json({
        error: "AI service is temporarily unavailable"
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "No response received from AI"
      });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("Chat API error:", error);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
}
