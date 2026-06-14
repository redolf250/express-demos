// src/queries/get-student.query.ts

import {IRequest} from "../mediator/types";

export class GetStudentQuery implements IRequest {
    constructor(public readonly id: string) {}
}