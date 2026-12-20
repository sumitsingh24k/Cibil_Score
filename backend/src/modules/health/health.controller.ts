import type { Request, Response } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { getHealthStatus } from './health.service.js';

export function getHealth(_request: Request, response: Response) {
  sendSuccess(response, getHealthStatus());
}
