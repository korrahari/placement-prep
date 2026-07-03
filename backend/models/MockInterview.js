const mongoose=require("mongoose");

const mockSchema=new mongoose.Schema({

  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  subject:String,

  difficulty:String,

  totalQuestions:Number,

  score:Number,

  strengths:[String],

  improvements:[String],

  nextTopics:[String]

},
{
  timestamps:true
});

module.exports=mongoose.model(
"MockInterview",
mockSchema
);