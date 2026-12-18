const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const ejsMate = require("ejs-mate");

const app = express();



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"public")));


app.get("/", (req, res) => {
  res.render("lists/index.ejs");
});



app.get("/contact",(req,res)=>{
  res.render("lists/contact.ejs");
})



mongoose.connect("mongodb://127.0.0.1:27017/bakeryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(8080, () => {
  console.log("Server running on port 8080");
});
