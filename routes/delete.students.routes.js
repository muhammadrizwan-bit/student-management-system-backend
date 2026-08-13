const express = require("express");

const {
  studentDeleteController,
} = require("../controllers/student.controller.js");

const deleteRouter = express.Router();

deleteRouter.delete(
  "/delete-students/:studentID",
  studentDeleteController
);

module.exports = deleteRouter;