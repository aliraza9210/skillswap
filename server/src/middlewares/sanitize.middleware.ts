import { NextFunction, Request, Response } from 'express';

/**
 * Strip MongoDB operator keys ($...) and dotted keys from user input.
 * Replaces express-mongo-sanitize, which crashes on Express 5 because
 * req.query is a read-only getter there.
 */
const clean = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (key.startsWith('$') || key.includes('.')) continue;
      out[key] = clean(val);
    }
    return out;
  }
  return value;
};

export const sanitizeInput = (req: Request, _res: Response, next: NextFunction) => {
  if (req.body) req.body = clean(req.body);
  if (req.params) {
    for (const key of Object.keys(req.params)) {
      if (key.startsWith('$') || key.includes('.')) delete (req.params as Record<string, unknown>)[key];
    }
  }
  next();
};
