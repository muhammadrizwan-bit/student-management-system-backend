
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
require("dotenv").config();

const { connectDB } = require("./config/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const getStudentRouters = require("./routes/get.student.routes")
const studentRouter = require("./routes/students.routes");
const studentDeleteRouter = require("./routes/delete.students.routes")

const app = express();


// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Database
connectDB();

// Routes
app.use("/api", studentRouter);
app.use("/api", studentDeleteRouter);
app.use("/api",getStudentRouters)
const PORT = process.env.PORT || 1318;
// Start server
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});