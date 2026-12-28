require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRouter = require("./src/routes/authRouter.js");
const postRouter = require("./src/routes/postRouter.js");
const categoryRouter = require("./src/routes/categoryRouter.js");

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credential: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/auth", authRouter);
app.use("/categories", categoryRouter);
app.use("/posts", postRouter);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
