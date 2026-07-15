// create th abckedn route that connent to forontend
import express from "express"
import {readUrlContent} from "./Parseurl"

const router=express.Router

router.post("/index",async(req,res)=>{
    try{
        const{userurl}=req.body;

        const Urlcontent=await readUrlContent(userurl)

        res.json({
            success:true,
            content
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
})

export default router