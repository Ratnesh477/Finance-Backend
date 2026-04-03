const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("../config/db")

dotenv.config()
connectDB()

const app = express()

app.use(express.json())

const authRoutes = require("./routes/authRoutes")
app.use("/api/auth", authRoutes)

const recordRoutes = require("./routes/recordRoutes")
app.use("/api/records", recordRoutes)

const dashboardRoutes = require("./routes/dashboardRoutes")
app.use("/api/dashboard", dashboardRoutes)

const { errorHandler } = require("./middleware/errorMiddleware")

app.use(errorHandler)

app.get("/", (req, res) => {
  res.send("API Running...")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

