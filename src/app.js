const express = require("express");
const connectDb = require("./config/database");
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res) =>{
  const user = new User({
    firstName: "Jatin",
    lastName: "Bansal",
    emailId: "jatin@bansal.com",
    password: "jatin@123",
    gender: "male",
    age: 20
  });
  try{
    await user.save();
    res.send("added succefully");  
  }catch{
    res.status(400).send("error addding data");
  }
})

connectDb()
  .then(() => {
    console.log("Connected succesfully");
    app.listen(3000, () => {
      console.log("Server is connected on port 3000!!!!");
    });
  })
  .catch(() => {
    console.error("connection failed");
  });
