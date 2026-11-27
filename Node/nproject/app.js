// import express from 'express'
// import userRoutes from './src/routes/userRoutes'

// const app = express();
// app.use(express.json())

// app.use('/Api/user',userRoutes)

// app.get('/',(req,res)=>{
//     res.send("response from server")
// })

// app.listen(process.env.PORT ||3000,()=>{
//     console.log('server is  running on port 3000')
// })

// pagination in express


const express = require("express")
const app = express()
const axios = require("axios")
app.use(express.json())

app.get('/',async(req,res)=>{

    try{
        const page =parseInt(req.query.page);
        const limit = parseInt(req.query.limit);


         const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    
    const users = response.data
    //calculation

    let startIndex = (page-1)*limit
    let endIndex = page*limit
    const paginatedUsers = users.slice(startIndex,endIndex)

    res.json({
        page,
        limit,
        totalUsers:users.length,
        data:paginatedUsers
    })
    }catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }

})


app.listen(5000,()=>{
    console.log("server ls running on 5000")
})