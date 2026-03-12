const express = require('express');
const app = express(); 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './src/views');
require('dotenv').config({quiet: true});
const Model = require('./models/user');
require('./config/db');

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/submit', async (req, res) => {
  try {
    const { name, email, age } = req.body;

    await Model.create({
      name,
      email,
      age,
    });
    console.log("User is :", name, email, age);
    res.redirect('/view');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving user");
  }
});


app.get('/view', async (req, res) => {

  try {
    const allUsers = await Model.find().lean();

    console.log("Users from DB:", allUsers); 

    res.render('view', { users: allUsers || [] });
  } catch (err) {
    console.error("VIEW ROUTE ERROR:", err);
    res.status(500).send("Database error");
  }
});

app.post('/delete/:id', async (req, res) => {
  try {
    await Model.findByIdAndDelete(req.params.id);
    res.redirect('/view');
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting user");
  }
});

module.exports = app;