// src/commands/create-student.handler.ts

import { ICommandHandler } from "../mediator/types";
import { CreateStudentCommand } from "./create-student.command";
import { randomUUID } from "node:crypto";
import {StudentRepository} from "../repositories/student.repository";

export class CreateStudentHandler implements ICommandHandler<CreateStudentCommand, any> {
    constructor(private readonly repo = new StudentRepository()) {}

    async execute(command: CreateStudentCommand) {
        const student = {
            id: randomUUID(),
            name: command.name,
            age: command.age
        };
        return this.repo.create(student);
    }
}