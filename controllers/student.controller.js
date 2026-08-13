
const studentModel = require("../models/user.models");

const studentAddController = async (req,res)=>{


  try {
    const {
      studentName,
      fatherName,
      age,
      studentClass,
      address,
    } = req.body;

    if (
      !studentName ||
      !fatherName ||
      !age ||
      !studentClass ||
      !address
    ) {
      return res.status(400).json({
        message: "Please fill in all fields",
      });
    }

    const studentExist = await studentModel.findOne({
      studentName,
      fatherName,
    });

    if (studentExist) {
      return res.status(409).json({
        message: "Student with this name and father name already exists",
      });
    }

    const student = await studentModel.create({
      studentName,
      fatherName,
      age,
      studentClass,
      address,
    });

    return res.status(201).json({
      message: "Student added successfully",
      student,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }


}

 const studentViewController = async (req,res)=>{
    const students = await studentModel.find({})
     res.status(200).json({
        message:"user feteched successfully ",
        students
     })


 }


const studentDeleteController = async (req, res) => {
  try {
    const { studentID } = req.params;

    const student = await studentModel.findByIdAndDelete(studentID);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    return res.status(200).json({
      message: "Student deleted successfully",
      student,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete student",
      error: error.message,
    });
  }
};
module.exports = {studentAddController,studentViewController,studentDeleteController}