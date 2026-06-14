// src/app.ts

import express from "express";
import { StudentController } from "./controllers/student.controller";
import {globalErrorHandler} from "./middlwares/globalErrorHandler";

const app = express();
app.use(express.json());

app.get("/students", StudentController.getAll);
app.post("/students", StudentController.create);
app.put("/students/:id", StudentController.update);
app.get("/students/:id", StudentController.getById);
app.use(globalErrorHandler);
app.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});