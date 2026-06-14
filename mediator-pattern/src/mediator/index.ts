// src/mediator/index.ts

import { Mediator } from "./mediator";
import { CreateStudentHandler } from "../commands/create-student.handler";
import { GetStudentHandler } from "../queries/get-student.handler";

export const mediator = new Mediator();

// Register handlers
mediator.register("CreateStudentCommand", new CreateStudentHandler());
mediator.register("GetStudentQuery", new GetStudentHandler());