// src/queries/get-student.handler.ts

import { IQueryHandler } from "../mediator/types";
import { GetStudentQuery } from "./get-student.query";
import {StudentRepository} from "../repositories/student.repository";

export class GetStudentHandler implements IQueryHandler<GetStudentQuery, any> {
    constructor(private readonly repo = new StudentRepository()) {}

    execute(query: GetStudentQuery) {
        return this.repo.findById(query.id);
    }
}