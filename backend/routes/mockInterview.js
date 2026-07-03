const express=require("express");

const router=express.Router();

const {

generateInterview

}=require(
"../controllers/mockInterviewController"
);

router.get(
"/generate",
generateInterview
);

module.exports=router;