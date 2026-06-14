// src/commands/create-student.command.ts

import { ICommand } from "../mediator/types";

export class CreateStudentCommand implements ICommand {
    constructor(
        public readonly name: string,
        public readonly age: number
    ) {}
}