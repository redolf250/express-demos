// src/controllers/student.controller.ts

import {NextFunction, Request, Response} from "express";
import { mediator } from "../mediator";
import { CreateStudentCommand } from "../commands/create-student.command";
import { GetStudentQuery } from "../queries/get-student.query";
import {GetStudentsQuery} from "../queries/get-students.query";
import {UpdateStudentCommand} from "../commands/update-student.command";
import {CancellationToken} from "../mediator/CancellationToken";

export class StudentController {

    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const token = new CancellationToken();
            const { name, age} = req.body;
            const result = await mediator.send(new CreateStudentCommand(name, age), token);
            res.json(result);
        }catch (e) {
            next(e)
        }
    }

    static async update(req: Request, res: Response) {
        const { id } = req.params;

        const command = new UpdateStudentCommand(id.toString(), req.body);

        const result = await mediator.send(command);

        res.json(result);
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
       try{
           const result = await mediator.send(new GetStudentsQuery());
           res.json(result);
       }catch (err: any) {
           next(err)
       }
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