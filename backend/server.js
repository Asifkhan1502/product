const express = require("express");

const app = express();
const db = require("./db");

const bodyParser = require("body-parser");

const cors = require('cors');

const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

//crud apis
//create , read , update , delete

//http methods
//  get - read ,
//  post - craete ,
//  put - update ,
//  delete - delete

//read - get method
app.get("/getAllStudent", (req, res) => {
  const sql = "select * from student";

  db.query(sql, (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error while fetching student data" });
    }
    return res
      .status(200)
      .json({ mesaage: "Student data fetched Successfully", result });
  });
});

//create - post method
app.post("/createStudent", (req, res) => {
  const sql = "insert into student(name, email, course) values (?,?,?)";

  const { name, email, course } = req.body;

  db.query(sql, [name, email, course], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while creating student" });
    }
    return res
      .status(200)
      .json({ mesaage: "Student created Successfully", name, email, course });
  });
});

//update - put method
app.put("/updateStudent/:id", (req, res) => {
  const sql = "update student set name=?, email=?, course=? where id = ?";

  const { id } = req.params;
  const { name, email, course } = req.body;

  db.query(sql, [name, email, course, id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error while updating student" });
    }
    return res
      .status(200)
      .json({ mesaage: "Student updated Successfully", name, email, course });
  });
});

//delete - delete method
app.delete("/deleteStudent/:id", (req, res) => {
    const sql = "delete from student where id = ?";
    
    const { id } = req.params;

  db.query(sql,[id], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Error while deleting student" });
    }
    return res
      .status(200)
      .json({ mesaage: "Student deleted Successfully", result });
  });
});


app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
