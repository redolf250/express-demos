// src/pipelines/validation.pipeline.ts

import { IPipelineBehavior } from "../mediator/types";
import { CreateStudentCommand } from "../commands/create-student.command";
import {CancellationToken} from "../mediator/CancellationToken";

export class ValidationPipeline implements IPipelineBehavior {
    async handle(request: any, next: () => Promise<any>, token?: CancellationToken) {
        if (request instanceof CreateStudentCommand) {
            if (!request.name || request.age <= 0) {
                throw new Error("Invalid student data");
            }
        }

        return next();
    }
}