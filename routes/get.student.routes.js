const express = require("express")
const studentController = require("../controllers/student.controller")

const getStudentRouter = express.Router()

getStudentRouter.get("/view-students",studentController.studentViewController,)

module.exports = getStudentRouter