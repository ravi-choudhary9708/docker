const express= require("express");
const app= express();

app.get("/",(req,res)=>{
    res.json({message:"hello from docker"})
});

app.listen(8000,()=>console.log(`server is running at port 8000`));