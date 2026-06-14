// src/commands/create-student.command.ts

import {IRequest} from "../mediator/types";
import {CancellationToken} from "../mediator/CancellationToken";

export class CreateStudentCommand implements IRequest {
    constructor(
        public readonly name: string,
        public readonly age: number
    ) {}
}