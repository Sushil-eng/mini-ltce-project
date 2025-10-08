const express = require('express');
const app = express();
const mysql = require('mysql2');
const { v4: uuidv4 } = require("uuid");
const methodOverride = require('method-override');
const path = require('path');
const ejsMate = require('ejs-mate');


app.use(express.static(path.join(__dirname, "/public")));
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"));
app.engine("ejs", ejsMate);

// Database connection

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'employe',
  password: 'Sushil9930@'
})

app.get("/employees/create", (req, res) => {
    res.render("new.ejs");
})

app.post("/employees/new", (req, res) => {
  const {first_name, last_name, email, phone, designation, department, salary, join_date, status} = req.body;
  let q = `insert into employees (id, first_name, last_name, email, phone, designation, department, salary, join_date, status) values ('${uuidv4()}', '${first_name}', '${last_name}', '${email}', '${phone}', '${designation}', '${department}', '${salary}', '${join_date}', '${status}')`;
  connection.query(q, (err, result) => {
    if(err) throw err;
    res.redirect("/employees/views");
  })
})

app.get("/", (req, res) => {
  console.log("home page")
  res.render("index.ejs")
})

app.get("/employees/views", (req, res) => {
  let q = "select * from employees";
  connection.query(q, (err, result) => {
    if(err) throw err;
    employees = result;
    res.render("data.ejs", {employees});
  })
})

app.get("/employees/:id", (req, res) => {
  const {id} = req.params;
  let q = `select * from employees where id='${id}'`;
  connection.query(q, (err, result) => {
    if(err) throw err;
    employee = result[0];
    res.render("employee.ejs", {employee});
  })
})

// Edit
app.get("/employees/:id/edit", (req, res) => {
  const {id} = req.params;
  let q = `select * from employees where id = '${id}'`;
  connection.query(q, (err, result) => {
    if(err) throw err;
    employee = result[0];
    res.render("edit.ejs", {employee});
  })
})

// update
app.post("/employees/:id/update", (req, res) => {
  const {id} = req.params;
  const {first_name, last_name, email, phone, designation, department, salary, status} = req.body;
  
  let q = `update employees set first_name='${first_name}', last_name='${last_name}', email='${email}', phone='${phone}', designation='${designation}', department='${department}', salary='${salary}', status='${status}' where id='${id}'`;
  connection.query(q, (err, result) => {
    if(err) throw err;
    res.redirect(`/employees/${id}`);
  }) 
})

//Delete
app.delete("/employees/:id/delete/", (req, res) => {
  const {id} = req.params;
  let q =`delete from employees where id='${id}'`;
  connection.query(q, (err, result) => {
    if(err) throw err;
    res.redirect("/employees/views");
  })
});

app.listen(3000, () => {
  console.log("server is running on port: 3000");
})