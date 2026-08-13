const mongoose = require("mongoose")

const userSchema =  new mongoose.Schema({
   studentName:{
    type:String,
    required:true
   },
   fatherName:{
    type:String,
    required:true
   },

   age:{
    type:Number,
    required:true
   },
   studentClass:{
    type:Number,
    required:true
   },
   address:{
    type:String,
    required:true
   }

},
{
    timestamps:true
}

)


const  studentModel = mongoose.model("students",userSchema)

module.exports = studentModel