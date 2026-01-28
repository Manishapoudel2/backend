const express = require("express")
const app =express()
app.get("/",(req,res)=>{
    res.send("Hello Express")
})

app.get("/about",(req,res)=>{
    res.send("This is about page")
})
app.get("/contact",(req,res)=>{
    res.send("This is Contact Page")
})
app.get("/home",(req,res)=>{
    res.send("Home")
})


app.listen(3000,()=>{
    console.log("App is running on 3000",`localhost:3000`)
})