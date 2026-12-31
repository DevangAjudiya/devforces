import { Router } from "express";
import { SignupSchema } from "../types";
import { db } from "db/client"
import { sendMail } from "../mail";
import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";

const userRouter = Router();

userRouter.post("/signin", async (req, res) => {
 try {
        const { success, data } = SignupSchema.safeParse(req.body);

        if (!success) {
            return res.status(400).json({
                error: "Invalid email"
            });
        }

        const user = await db.orm.public.User.upsert({
            create: {
                email: data.email,
                role: "User"
            },
            update: {
                email: data.email
            },
            conflictOn: ["email"]
        });

        const secret = process.env.EMAIL_JWT_SECRET;

        if (!secret) {
            return res.status(500).json({
                error: "JWT secret not configured"
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            secret,
            { expiresIn: "1h" }
        );

        if (process.env.NODE_ENV === "production") {
            await sendMail(
                data.email,
                "Login to contest platform",
                `Click this link https://contest.com/post_login/${token}`
            );
        }

        return res.status(200).json({
            message: "Signup successful. Please check your email for the login link.",
            user,
            token
        });

    } catch (error) {
        console.error("Signin error:", error);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
});

userRouter.get("/signin/post", async (req, res) => {
   
    try{
        const { token } = req.query;
        const secret = process.env.EMAIL_JWT_SECRET;
        if (!secret) {
            return res.status(500).json({
                error: "JWT secret not configured"
            }); 
        }
        const decodedToken = jwt.verify(token as string, secret as string) as { userId: string };
        if (!decodedToken.userId) {
            return res.status(400).json({
                error: "Invalid token"
            });
        }else{
            const userJwtSecret = process.env.USER_JWT_SECRET;
            if (!userJwtSecret) {
                return res.status(500).json({
                    error: "JWT secret not configured"
                });
            }
            const token = jwt.sign(
                { userId: decodedToken.userId },
                userJwtSecret,
                { expiresIn: "1h" }
            );
            return res.status(200).json({
                message: "Login successful.",
                token
            });
        }
    }
    catch(error){
        console.error("Signin post error:", error);
        return res.status(500).json({
            error: "Internal server error"
        });
    }
}
)


export default userRouter;