import type { Request, Response, NextFunction } from "express";

interface CustomError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (err: CustomError , req: Request, res: Response , next: NextFunction): void => {
  console.log(err)
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Something went wrong';

  res.status(statusCode).json({
    success: false,
    message,
  });
};

