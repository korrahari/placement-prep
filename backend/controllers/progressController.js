const UserProgress = require(
  "../models/UserProgress"
);

exports.saveQuizScore =
async (req, res) => {

  try {

    const {
      user,
      score,
      strengths,
      improvements,
      recommendations
    } = req.body;

    let progress =
    await UserProgress.findOne({
      user
    });

    if (!progress) {

      progress =
      await UserProgress.create({

        user,

        weeklyQuizScore:
        score,

        strengths,

        improvements,

        recommendations,

        overallProgress:
        score

      });

    }

    else {

      progress.weeklyQuizScore =
      score;

      progress.strengths =
      strengths;

      progress.improvements =
      improvements;

      progress.recommendations =
      recommendations;

      progress.overallProgress =
      Math.round(

      (

      progress.weeklyQuizScore +

      progress.mockInterviewScore +

      progress.codingScore +

      progress.resumeScore

      ) / 4

      );

      await progress.save();

    }

    res.json({

      message:
      "Quiz Score Saved",

      progress

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      message:
      err.message

    });

  }

};

exports.saveInterviewScore =
async (req, res) => {

  try {

    const {
      user,
      score,
      strengths,
      improvements,
      recommendations
    } = req.body;

    let progress =
    await UserProgress.findOne({
      user
    });

    if (!progress) {

      progress =
      await UserProgress.create({

        user,

        mockInterviewScore:
        score,

        strengths,

        improvements,

        recommendations,

        overallProgress:
        score

      });

    }

    else {

      progress.mockInterviewScore =
      score;

      progress.strengths =
      strengths;

      progress.improvements =
      improvements;

      progress.recommendations =
      recommendations;

      progress.overallProgress =
      Math.round(

      (

      progress.weeklyQuizScore +

      progress.mockInterviewScore +

      progress.codingScore +

      progress.resumeScore

      ) / 4

      );

      await progress.save();

    }

    res.json({

      message:
      "Interview Score Saved",

      progress

    });

  }

  catch(err){

    console.log(err);

    res.status(500).json({

      message:
      err.message

    });

  }

};