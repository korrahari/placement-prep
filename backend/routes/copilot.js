const Chat = require("../models/Chat");
const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

// Ask AI
router.post("/", async (req, res) => {
  try {
    const { question, chatId } = req.body;

    let aiAnswer = "";
    if (!process.env.GROQ_API_KEY) {
      aiAnswer = `Hello! 👋 I am Placement Copilot. (Note: Provide GROQ_API_KEY in environment variables to enable live AI responses.)\n\nFor "${question}", I recommend reviewing fundamental concepts in DSA, practice coding problems, and refine your resume metrics.`;
    } else {
      const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
      const chatCompletion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: `You are Placement Copilot. Answer placement and career related questions.`
          },
          { role: "user", content: question }
        ],
        temperature: 0.5,
        max_tokens: 1024,
      });
      aiAnswer = chatCompletion.choices[0].message.content;
    }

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