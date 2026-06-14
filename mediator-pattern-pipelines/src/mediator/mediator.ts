// src/mediator/mediator.ts

import { IRequestHandler, IPipelineBehavior } from "./types";
import {CancellationToken} from "./CancellationToken";
import {response} from "express";

export class Mediator {
    private readonly handlers = new Map<Function, IRequestHandler<any, any>>();
    private readonly pipelines: IPipelineBehavior[] = [];

    registerHandler<TRequest, TResult>(requestType: new (...args: any[]) => TRequest, handler: IRequestHandler<TRequest, TResult>) {
        this.handlers.set(requestType, handler);
    }

    addPipeline(pipeline: IPipelineBehavior<any, any>) {
        this.pipelines.push(pipeline);
    }

    async send<TRequest, TResult>(
        request: TRequest,
        token: CancellationToken = new CancellationToken()
    ): Promise<TResult> {

        const handler = this.handlers.get(
            (request as any).constructor
        );

        if (!handler) {
            throw new Error(`No handler registered`);
        }

        const executeHandler = async () => {
            if (token.isCancelled) {
                throw new Error("Request cancelled");
            }

            return handler.handle(request);
        };

        const pipelineChain = this.pipelines.reduceRight(
            (next, pipeline) => {
                return () => pipeline.handle(request, next, token);
            },
            executeHandler
        );

        return pipelineChain();
    }
}