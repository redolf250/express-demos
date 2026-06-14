// src/commands/update-student.command.ts

import { IRequest } from "../mediator/types";
import { StudentDto } from "../dtos/student.dto";

export class UpdateStudentCommand implements IRequest {
    constructor(
        public readonly id: string,
        public readonly dto: StudentDto
    ) {}
}