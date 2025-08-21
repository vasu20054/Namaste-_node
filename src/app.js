const express=require('express'); 
const app=express();
//Request Handlers for Login
app.use("/login",(req,res) => {
    res.send("LoginPage");
    console.log("LoginPage");
});

//Request Handlers for Signup
app.use("/signup",(req,res) =>{
    res.send("SignupPage");
    console.log("Signup");
});

app.listen(7777,() =>{
    console.log("Sever is running on port 7777");
});

