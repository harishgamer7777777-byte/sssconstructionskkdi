module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "Method not allowed" }); }
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host && new URL(origin).host !== host) return res.status(403).json({ error: "Invalid origin" });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: "AI assistant is not configured yet." });
  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
    if (!messages.length) return res.status(400).json({ error: "Send a message to continue." });
    const safe = messages.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 1200) }));
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.GROQ_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 500,
        messages: [{ role: "system", content: "You are the SSS CONSTRUCTIONS website assistant for Karaikudi, Tamil Nadu. The business is led by Er. S. Thanapandian, B.E., Licensed Building Surveyor. Services: architecture, interior design, exterior design, building plans, approval plans, cost estimation, construction, alteration and renovation, and demolition. Be concise, helpful and professional. Do not invent prices, approvals, licences, project results or timelines. For official approvals and technical decisions, advise users to confirm with the relevant authority and the licensed professional. For enquiries, direct users to call +91 96004 60325 or use the website contact form. Never request passwords, payment card details or sensitive personal information." }, ...safe]
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "AI service temporarily unavailable." });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || "Please try again." });
  } catch (e) { return res.status(500).json({ error: "Unable to process the request." }); }
};