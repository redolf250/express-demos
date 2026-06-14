import {StudentRepository} from "../repositories/student.repository";
import {GetStudentQuery} from "./get-student.query";
import {IRequestHandler} from "../mediator/types";

export class GetStudentsHandler implements IRequestHandler<GetStudentQuery, any> {
    constructor(private readonly studentRepository = new StudentRepository()) {}
    async handle(query: GetStudentQuery) {
        return this.studentRepository.findAll();
    }
}