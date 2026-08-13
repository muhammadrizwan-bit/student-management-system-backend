const express = require("express");
const studentController = require("../controllers/student.controller");

const studentRouter = express.Router();

studentRouter.post(
  "/add-students",
  studentController.studentAddController
);


module.exports = studentRouter;