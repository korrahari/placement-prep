const axios = require('axios');

exports.atsScore = async (req, res) => {
  const { text, jobDescription } = req.body;
  const jd = (jobDescription || '').toLowerCase().split(/[\s,.]+/);
  const words = new Set((text||'').toLowerCase().split(/[\s,.]+/));
  let matches = 0;
  jd.forEach(w => { if (w && words.has(w)) matches++; });
  const score = jd.length ? Math.round((matches / jd.length) * 100) : 0;
  res.json({ score, matches, total: jd.length });
};

exports.mockInterview = async (req, res) => {
  const { prompt } = req.body;
  if (process.env.OPENAI_API_KEY) {
    try {
      const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [{ role: 'system', content: 'You are an interviewer.' }, { role: 'user', content: prompt }]
      }, { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } });
      return res.json({ ai: resp.data });
    } catch (err) { return res.status(500).json({ message: err.message }); }
  }
  res.json({ feedback: 'No AI key configured. Provide OPENAI_API_KEY to enable AI feedback.' });
};
