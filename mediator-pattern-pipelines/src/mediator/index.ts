// src/mediator/index.ts

import { Mediator } from "./mediator";

// handlers
import { CreateStudentHandler } from "../commands/create-student.handler";
import { GetStudentHandler } from "../queries/get-student.handler";

// requests
import { CreateStudentCommand } from "../commands/create-student.command";
import { GetStudentQuery } from "../queries/get-student.query";

// pipelines
import { LoggingPipeline } from "../pipelines/logging.pipeline";
import { ValidationPipeline } from "../pipelines/validation.pipeline";
import {GetStudentsQuery} from "../queries/get-students.query";
import {GetStudentsHandler} from "../queries/get-students.handler";
import {UpdateStudentCommand} from "../commands/update-student.command";
import {UpdateStudentHandler} from "../commands/update-student.handler";
import {AuthPipeline} from "../pipelines/auth.pipeline";

export const mediator = new Mediator();

// register handlers (TYPE SAFE)
mediator.registerHandler(CreateStudentCommand, new CreateStudentHandler());
mediator.registerHandler(UpdateStudentCommand, new UpdateStudentHandler());

mediator.registerHandler(GetStudentQuery, new GetStudentHandler());
mediator.registerHandler(GetStudentsQuery, new GetStudentsHandler());

// register pipelines (ORDER MATTERS)
mediator.addPipeline(new LoggingPipeline());
mediator.addPipeline(new ValidationPipeline());
mediator.addPipeline(new AuthPipeline());