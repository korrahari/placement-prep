const express =
require("express");

const router =
express.Router();

const {

saveQuizScore,

saveInterviewScore

} = require(
"../controllers/progressController"
);

router.get(
"/quiz",
(req,res)=>{

res.json({

message:
"Progress API Working"

});

}
);

router.post(
"/quiz",
saveQuizScore
);

router.post(
"/interview",
saveInterviewScore
);

module.exports =
router;