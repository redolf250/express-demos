// src/mediator/types.ts

/**
 * Marker interface for Command objects.
 * Commands represent an intent to change the state of the system.
 */
export interface ICommand {}

/**
 * Marker interface for Query objects.
 * Queries represent a request to retrieve data from the system without changing its state.
 */
export interface IQuery {}

/**
 * Interface for Command Handlers.
 * @template TCommand - The type of command this handler processes, must implement ICommand.
 * @template TResult - The type of result returned after executing the command.
 */
export interface ICommandHandler<TCommand, TResult> {
    /**
     * Executes the given command and returns a result.
     * @param command - The command to execute.
     * @returns The result of the command execution.
     */
    execute(command: TCommand): TResult;
}

/**
 * Interface for Query Handlers.
 * @template TQuery - The type of query this handler processes, must implement IQuery.
 * @template TResult - The type of result returned after executing the query.
 */
export interface IQueryHandler<TQuery, TResult> {
    /**
     * Executes the given query and returns a result.
     * @param query - The query to execute.
     * @returns The result of the query execution.
     */
    execute(query: TQuery): TResult;
}