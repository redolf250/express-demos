import {CancellationToken} from "../mediator/CancellationToken";

export class LoggingPipeline {
    async handle(request: any, next: () => Promise<any>, token?: CancellationToken) {
        const start = Date.now();

        console.log("➡️ Request:", request.constructor.name, request);

        const result = await next();

        const duration = Date.now() - start;

        console.log("⬅️ Response:", result);
        console.log(`⏱ Duration: ${duration}ms`);

        return result;
    }
}