const express = require("express");
const connectToDb = require("./src/config/db")
const studentSchema = require("./src/models/studentSchema");
const router = require("./src/routes/studentRoutes")

const app = express();

app.use(express.json());

app.use("/api/students", router);

// app.get("/", (req, res) => {
//     res.send("Hello this is my new project, Student Management API");

// });

// console.log("Before database connection");
connectToDb();
// console.log("After database connection");
app.listen(3000, ()=> {
    console.log("mere server chal gya");
});