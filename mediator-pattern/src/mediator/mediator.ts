// src/mediator/mediator.ts

/**
 * Mediator class that handles the registration and dispatching of commands and queries.
 */
export class Mediator {
    private readonly handlers = new Map<string, any>();

    /**
     * Registers a handler for a specific command or query type.
     * @param key - The name of the command or query constructor.
     * @param handler - The handler instance to register.
     */
    register(key: string, handler: any) {
        this.handlers.set(key, handler);
    }

    /**
     * Sends a request (Command or Query) to its registered handler.
     * @template TResult - The expected return type of the request.
     * @param request - The request object (Command or Query).
     * @returns The result of the request execution.
     * @throws {Error} If no handler is registered for the request type.
     */
    async send<TResult = any>(request: any): Promise<TResult> {
        const key = request.constructor.name;
        const handler = this.handlers.get(key);

        if (!handler) {
            throw new Error(`No handler registered for ${key}`);
        }

        return await handler.execute(request);
    }
}