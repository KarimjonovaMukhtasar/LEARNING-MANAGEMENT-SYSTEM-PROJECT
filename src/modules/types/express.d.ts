import 'express';

declare module 'express' {
  interface Request {
    cookies: Record<string, any>;
    user?: {
      id: string;
      role: string;
      phone: string;
      iat?: number;
      exp?: number;
    };
  }
}