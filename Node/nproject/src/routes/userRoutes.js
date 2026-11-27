import express from 'express';
const router = express.Router()

router.get('/userInfo',(req,res)=>{
    res.send("response from user route")
})

export default router