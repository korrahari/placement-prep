const mongoose = require("mongoose");

const weeklyQuizSchema = new mongoose.Schema(
{
  week:Number,
  subject:String,
  difficulty:String,

  questions:[
    {
      question:String,
      options:[String],
      answer:String
    }
  ]
},
{
  timestamps:true
}
);

module.exports=mongoose.model(
"WeeklyQuiz",
weeklyQuizSchema
);