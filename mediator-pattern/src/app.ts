// src/app.ts

import express from "express";
import { StudentController } from "./controllers/student.controller";

const app = express();
app.use(express.json());

app.post("/students", StudentController.create);
app.get("/students/:id", StudentController.getById);

app.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});