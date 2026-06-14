import {IPipelineBehavior} from "../mediator/types";
import {CancellationToken} from "../mediator/CancellationToken";
import {NextFunction} from "express";
import {UnauthorizedError} from "../exceptions/UnauthorizedError";

export class AuthPipeline implements IPipelineBehavior {
    async handle(request: Request, next: NextFunction, token: CancellationToken) {
        const authorized = true; // simulate

        if (!authorized) throw new UnauthorizedError("Unauthorized");

        return next();
    }
}