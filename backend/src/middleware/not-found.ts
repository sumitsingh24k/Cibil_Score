import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../shared/errors.js';

export function notFoundHandler(_request: Request, _response: Response, next: NextFunction) {
  next(new AppError(404, 'ROUTE_NOT_FOUND', 'The requested API route could not be found.'));
}
