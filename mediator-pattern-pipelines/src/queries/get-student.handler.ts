// get-student.handler.ts

import {GetStudentQuery} from "./get-student.query";
import {StudentRepository} from "../repositories/student.repository";
import {IRequestHandler} from "../mediator/types";

export class GetStudentHandler implements IRequestHandler<GetStudentQuery, any> {
    constructor(private readonly studentRepository = new StudentRepository()) {}
    async handle(query: GetStudentQuery) {
        return this.studentRepository.findById(query.id);
    }
}