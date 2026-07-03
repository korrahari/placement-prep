const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema(
{
  personal:{
    fullName:String,
    jobTitle:String,
    email:String,
    phone:String,
    linkedin:String,
    github:String,
    portfolio:String,
    address:String,
  },

  objective:String,

  education:[
    {
      college:String,
      degree:String,
      year:String,
      cgpa:String,
    },
  ],

  skills:[String],

  projects:[
    {
      title:String,
      tech:String,
      description:String,
      github:String,
    },
  ],

  experience:[
    {
      company:String,
      role:String,
      duration:String,
      description:String,
    },
  ],

  certificates:[
    {
      name:String,
      organization:String,
      year:String,
    },
  ],

  achievements:[
    {
      title:String,
      description:String,
    },
  ],

  languages:[String],
},
{
  timestamps:true,
}
);

module.exports = mongoose.model("Resume", ResumeSchema);