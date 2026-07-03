const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    title: String,

    messages: [
      {
        question: String,
        answer: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Chat", chatSchema);