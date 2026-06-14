// src/mediator/types.ts

import {CancellationToken} from "./CancellationToken";

export interface IRequest {}

export interface IRequestHandler<TRequest, TResult> {
    handle(request: TRequest): Promise<TResult>;
}

// Pipeline behavior (middleware)
export interface IPipelineBehavior<TRequest = any, TResult = any> {
    handle(request: TRequest, next: () => Promise<TResult>,   token: CancellationToken): Promise<TResult>;
}