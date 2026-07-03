const axios = require('axios');

// Submit code to Judge0 (optional). Requires JUDGE0_URL and JUDGE0_API_KEY in env.
exports.submit = async (req, res) => {
  const { source_code, language_id, stdin } = req.body;
  const url = process.env.JUDGE0_URL;
  const key = process.env.JUDGE0_API_KEY;
  if (!url) return res.status(400).json({ message: 'Judge0 not configured' });
  try {
    const r = await axios.post(`${url}/submissions?base64_encoded=false&wait=true`, { source_code, language_id, stdin }, { headers: { 'X-RapidAPI-Key': key, 'Content-Type': 'application/json' } });
    res.json(r.data);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
