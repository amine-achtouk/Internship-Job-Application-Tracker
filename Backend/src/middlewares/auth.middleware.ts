import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js"
import { verifyAccessToken} from "../utils/jwt.js"

export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
    };
}

const authMiddleware = (req: AuthenticatedRequest, res: Response , next: NextFunction) => {

    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AppError('Not authorized', 401))
    }

    const token = authHeader.split(' ')[1]
    if (!token) return next(new AppError("Not authorized, token missing", 401));

    const decoded = verifyAccessToken(token)
    if(!decoded) return next(new AppError('Invalid or expired token', 401))

    req.user = { id: decoded.id }
    next()
}

export default authMiddleware;