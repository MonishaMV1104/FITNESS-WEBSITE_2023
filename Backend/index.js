const express = require ("express");
const cors = require ("cors");
const mongoose = require("mongoose")
require("./db/config");
const User = require("./db/User");

const app=express();


app.use (express.json());
app.use (cors());

//api enpoints
app.post('/signup', async(req,resp)=>{
    let user = new User(req.body)
    let result = await user.save()
    result = result.toObject()
    delete result.password
    resp.send(result)
})

app.post('/login', async(req,resp)=>{
    if(req.body.password && req.body.email) {
    let user = await User.findOne(req.body).select("-password")
    if(user) {
        resp.send(user)
    } else {
        resp.send({result:"No User Found"})
    }
}
})

app.listen(5000);
