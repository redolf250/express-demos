// src/queries/get-student.query.ts

import { IQuery } from "../mediator/types";

export class GetStudentQuery implements IQuery {
    constructor(public readonly id: string) {}
}