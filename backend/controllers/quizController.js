const java = require("../data/java");
const dsa = require("../data/dsa");
const aptitude = require("../data/aptitude");
const sql = require("../data/sql");
const dbms = require("../data/dbms");
const os = require("../data/os");
const cn = require("../data/cn");
const javascript = require("../data/javascript");
const react = require("../data/react");
const node = require("../data/node");

exports.getWeeklyQuiz = async (req, res) => {

  const allQuestions = [

    ...java,

    ...dsa,

    ...aptitude,

    ...sql,

    ...dbms,

    ...os,

    ...cn,

    ...javascript,

    ...react,

    ...node

  ];

  const quiz = [...allQuestions]

    .sort(() => Math.random() - 0.5)

    .slice(0, 20);

  res.json({

    totalQuestions: 20,

    questions: quiz

  });

};