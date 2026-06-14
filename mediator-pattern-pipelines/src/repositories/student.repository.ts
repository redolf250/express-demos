// repositories/student.repository.ts

import { students } from "../db/fake-db";
import { Student } from "../models/student";

export class StudentRepository {

    create(student: Student) {
        students.push(student);
        return student;
    }

    findById(id: string) {
        return students.find(s => s.id === id);
    }

    update(id: string, updates: Partial<Student>) {
        const student = this.findById(id);

        if (!student) return null;

        Object.assign(student, updates);

        return student;
    }

    findAll() {
        return students;
    }
}