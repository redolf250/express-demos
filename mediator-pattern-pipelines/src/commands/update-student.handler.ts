// src/commands/update-student.handler.ts

import { IRequestHandler } from "../mediator/types";
import { UpdateStudentCommand } from "./update-student.command";
import { StudentRepository } from "../repositories/student.repository";

export class UpdateStudentHandler
    implements IRequestHandler<UpdateStudentCommand, any> {

    private readonly repo = new StudentRepository();

    async handle(command: UpdateStudentCommand) {
        const { id, dto } = command;

        const updated = this.repo.update(id, dto);

        if (!updated) {
            throw new Error("Student not found");
        }

        return updated;
    }
}