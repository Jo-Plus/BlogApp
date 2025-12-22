const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const moment = require("moment");
const methodOverride = require("method-override");
const Customer = require("./models/customerSchema");
require("dotenv").config();

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

const dbURI =
  process.env.MONGO_URI ||
  "mongodb+srv://BlogApp:987654321@cluster0.kiia22v.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(dbURI)
  .then(() => {
    console.log("Connected to MongoDB ^_^");
  })
  .catch((err) => {
    console.log("DB Connection Error:", err);
  });

app.get("/status", (req, res) => {
  res.status(200).send("<h1>Server is running successfully on Vercel! 🚀</h1>");
});

app.get("/", (req, res) => {
  Customer.find()
    .then((result) => {
      res.render("index", { arr: result, moment });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send("Internal Server Error");
    });
});

app.get("/user/add.html", (req, res) => res.render("user/add"));

app.post("/user/add.html", (req, res) => {
  Customer.create(req.body)
    .then(() => res.redirect("/"))
    .catch((err) => console.log(err));
});

app.post("/search", (req, res) => {
  Customer.find({ firstName: req.body.searchText })
    .then((result) => {
      res.render("user/search", { arr: result, moment });
    })
    .catch((err) => console.log(err));
});

app.get("/user/:id", (req, res) => {
  Customer.findById(req.params.id)
    .then((result) => {
      res.render("user/view", { arr: result, moment });
    })
    .catch((err) => console.log(err));
});

app.get("/edit/:id", (req, res) => {
  Customer.findById(req.params.id)
    .then((result) => {
      res.render("user/edit", { obj: result, moment });
    })
    .catch((err) => console.log(err));
});

app.put("/edit/:id", (req, res) => {
  Customer.updateOne({ _id: req.params.id }, req.body)
    .then(() => res.redirect("/"))
    .catch((err) => console.log(err));
});

app.delete("/delete/:id", (req, res) => {
  Customer.deleteOne({ _id: req.params.id })
    .then(() => res.redirect("/"))
    .catch((err) => console.log(err));
});

if (process.env.NODE_ENV !== "production") {
  const port = 3000;
  app.listen(port, () => {
    console.log(`Local server: http://localhost:${port}`);
  });
}

module.exports = app;
