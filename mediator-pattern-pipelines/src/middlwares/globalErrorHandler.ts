import { Request, Response, NextFunction } from "express";
import {AppError} from "../exceptions/AppError";


export function globalErrorHandler(
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) {
    console.error(err); // log it (replace with logger later)

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    // unknown/unexpected error
    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}