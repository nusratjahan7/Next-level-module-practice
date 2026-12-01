import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = (...roles: any) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        // console.log(roles);
        // 1 -. if the token exist
        // 2 -> token verify
        // 3 -> check if the user exist
        // 4 -> if the user status active
        // console.log(req.headers.authorization);

        const token = req.headers.authorization;
        if (!token) {
            res.status(401).json({
                success: false,
                message: "Unauthorized access!!",
            });
        }
        const decode = jwt.verify(
            token as string,
            config.jwt_secret,
        ) as JwtPayload;
        const user = await pool.query(
            `
        SELECT * FROM users WHERE email=$1
        `,
            [decode.email],
        );
        // console.log(user.rows[0]);

        if (user.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User not found!!",
            });
            return;
        }

        if (!user.rows[0].is_active) {
            res.status(403).json({
                success: false,
                message: "Forbidden!!",
            });
            return;
        }

        // console.log(req); req : {body : ""}

        req.user = decode;

        // console.log(req); req : {body : "", user : ""}

        next();
    };
};

export default auth;
