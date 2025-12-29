const express = require("express");
const app = express();
const path = require("path");
const port = 8080;
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.use(express.urlencoded({extended: true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

let tweets = [
  {
    id: uuidv4(),
    username: "saika",
    content: "BIG news! Our new app is LIVE! 🚀 Check out the new features & download now:"
  },
  {
    id: uuidv4(),
    username: "sarika",
    content: "This new AI tool is a game-changer for content creation!"
  },
  {
    id: uuidv4(),
    username: "saima",
    content: "We just dropped a new blog post on how to use Twitter for business. Check it out!"
  },
  {
    id: uuidv4(),
    username: "sneha",
    content: "WFH today, but def not AFK. Will LMK when the report is done. TTYL!"
  },
  {
    id: uuidv4(),
    username: "ananya",
    content: "Super excited to share my new portfolio. Would love your feedback! ✨"
  }
]


app.get("/users" , (req, res) => {
    res.render("index.ejs" ,{ tweets });
});

app.get("/users/new", (req , res) => {
    res.render("new.ejs", );
});

app.post("/users", (req, res) => {
    let { username,content } = req.body;
    let  id  = uuidv4();
    tweets.push({id, username, content});
    res.redirect("/users");
});

app.get("/users/:id" , (req , res) => {
    let { id } = req.params;
    let tweet = tweets.find((t) => id === t.id);
    res.render("show.ejs", { tweet });
});

app.patch("/users/:id" , (req , res) => {
    let { id } = req.params;
    let newTweet = req.body.content;
    let tweet = tweets.find((t) => id === t.id);
    tweet.content = newTweet;
    console.log(tweet);
    res.redirect("/users");
});

app.get("/users/:id/edit" , (req , res) =>{
    let { id } = req.params;
    let tweet = tweets.find((t) => id === t.id);
    res.render("edit.ejs",{ tweet });
});

app.delete("/users/:id", (req, res) => {
    let { id } = req.params;
    tweets = tweets.filter((t) => id !== t.id);
    res.redirect("/users");
});

app.listen(port, () => {
    console.log(`Server is working port ${port}`);
});