const axios = require("axios");

console.log("✅ githubController loaded");

exports.analyze = async (req, res) => {
  try {
    const { username } = req.body;

    console.log("GitHub Username:", username);

    if (!username) {
      return res.status(400).json({
        message: "GitHub username is required",
      });
    }

    const profile = await axios.get(
      `https://api.github.com/users/${username}`
    );

    const repos = await axios.get(
      `https://api.github.com/users/${username}/repos?sort=updated`
    );

    res.json({
      success: true,
      profile: profile.data,
      repos: repos.data,
    });

  } catch (err) {
    console.log("GitHub Error:", err.response?.data || err.message);

    res.status(404).json({
      success: false,
      message: "GitHub User Not Found",
    });
  }
};