// create-student.handler.ts

import {CreateStudentCommand} from "./create-student.command";

import * as crypto from "node:crypto";
import {StudentRepository} from "../repositories/student.repository";
import {IRequestHandler} from "../mediator/types";

export class CreateStudentHandler implements IRequestHandler<CreateStudentCommand, any>{

    constructor(private readonly studentRepository = new StudentRepository()) {}

    async handle(command: CreateStudentCommand) {
        const { name, age } = command;
        const student = {
            id: crypto.randomUUID(),
            name: name,
            age: age
        };

        return this.studentRepository.create(student);
    }
}