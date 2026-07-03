const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/run", async (req, res) => {
  try {
    const {
      source_code,
      language_id,
      stdin,
    } = req.body;

    if (!source_code || source_code.trim() === "") {
      return res.status(400).json({
        message: "Please write your code first."
      });
    }

    // Submit code
    const submit = await axios.post(
      "http://localhost:2358/submissions?base64_encoded=false&wait=false",
      {
        source_code,
        language_id,
        stdin
      }
    );

    const token = submit.data.token;

    // Wait a little
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Get result
    const result = await axios.get(
      `http://localhost:2358/submissions/${token}?base64_encoded=false`
    );

    res.json(result.data);

  } catch (err) {

  console.log("========== ERROR ==========");

  if (err.response) {
    console.log("Status:", err.response.status);

    console.log(
      JSON.stringify(
        err.response.data,
        null,
        2
      )
    );
  } else {
    console.log(err);
  }

  console.log("===========================");

  res.status(500).json({
    error: err.response?.data || err.message
  });

}
});

module.exports = router;