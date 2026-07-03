const Chat = require("../models/Chat");
const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Ask AI
router.post("/", async (req, res) => {
  try {
    const { question, chatId } = req.body;

    const chatCompletion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "system",
            content: `
You are Placement Copilot.

Answer ONLY placement and career related questions.

Topics:
- DSA
- Programming
- Web Development
- DBMS
- Operating Systems
- Computer Networks
- OOPS
- SQL
- Aptitude
- Resume Building
- ATS Optimization
- HR Interviews
- Technical Interviews
- Mock Interviews
- Company Preparation

If the user says:
hi
hello
hey
who are you

Reply:

Hello! 👋

I am Placement Copilot.

I can help you with:
• DSA
• Programming
• Aptitude
• Resume Building
• ATS Optimization
• HR Interviews
• Technical Interviews
• Mock Interviews
• Company Preparation

Ask me any placement related question.

If the user asks unrelated questions reply ONLY:

I am a Placement Copilot and I only answer placement and career related questions.
`,
          },
          {
            role: "user",
            content: question,
          },
        ],

        temperature: 0.5,
        max_tokens: 1024,
      });

    const aiAnswer =
      chatCompletion.choices[0].message.content;

    let chat;

    // Existing Chat
    if (chatId) {
      chat = await Chat.findById(chatId);

      if (!chat) {
        chat = await Chat.create({
          title:
            question.length > 25
              ? question.substring(0, 25) + "..."
              : question,
          messages: [],
        });
      }

      chat.messages.push({
        question: question,
        answer: aiAnswer,
      });

      await chat.save();
    }

    // New Chat
    else {
      chat = await Chat.create({
        title:
          question.length > 25
            ? question.substring(0, 25) + "..."
            : question,

        messages: [
          {
            question: question,
            answer: aiAnswer,
          },
        ],
      });
    }

    res.json({
      answer: aiAnswer,
      chatId: chat._id,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// Get History
router.get("/history", async (req, res) => {
  try {
    const chats = await Chat.find().sort({
      createdAt: -1,
    });

    res.json(chats);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// Delete All Chats
router.delete("/clear", async (req, res) => {
  try {
    await Chat.deleteMany({});

    res.json({
      message: "All chats deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// Delete One Chat
router.delete("/:id", async (req, res) => {
  try {
    await Chat.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Chat deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;