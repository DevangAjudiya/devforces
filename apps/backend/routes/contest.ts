import { Router } from "express";
import {db} from "db/client"
const contestRouter = Router();

contestRouter.get("/active",(req,res)=>{
    const {offset,page}= req.query;

})

contestRouter.get("/finished",(req,res)=>{
    const {offset,page}= req.query;
    
})

contestRouter.get("/:contestId",(req,res)=>{
    const contestId = req.params.contestId
    
})

contestRouter.get("/:contestId/challengedId",(req,res)=>{
    const contestId = req.params.contestId

})

contestRouter.get("/leaderboard/:contestId",(req,res)=>{
    const contestId = req.params.contestId
    
    
})

contestRouter.post("/submit/:challengeId",(req,res)=>{

})


export default contestRouter