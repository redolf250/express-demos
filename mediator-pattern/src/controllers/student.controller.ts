// src/controllers/student.controller.ts

import { Request, Response } from "express";
import { mediator } from "../mediator";
import { CreateStudentCommand } from "../commands/create-student.command";
import { GetStudentQuery } from "../queries/get-student.query";

export class StudentController {

    static async create(req: Request, res: Response) {
        const { name, age } = req.body;
        const result = await mediator.send(new CreateStudentCommand(name, age));
        res.json(result);
    }

    static async getById(req: Request, res: Response) {
        const { id } = req.params;

        const result = await mediator.send(new GetStudentQuery(id.toString()));

        // if (!result) {
        //     return res.status(404).json({ message: "Student not found" });
        // }

        res.json(result);
    }
}