import { Router } from "express";
import { SignupSchema } from "../types";
import { db } from "db/client"
import { sendMail } from "../mail";
import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import { adminMiddleware } from "../middleware/admin";

const adminRouter =Router();

adminRouter.post("/signin", async (req, res) => {
 try {
        const { success, data } = SignupSchema.safeParse(req.body);

        if (!success) {
            return res.status(400).json({
                error: "Invalid email"
            });
        }

        const admin = await db.orm.public.User.where({ email: data.email }).first();

        const secret = process.env.EMAIL_JWT_SECRET;
        if (!admin) {
            return res.status(404).json({
                error: "User not found"
            });
        }
        if (!secret) {
            return res.status(500).json({
                error: "JWT secret not configured"
            });
        }

        const token = jwt.sign(
            { userId: admin.id,
            },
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
            admin,
            token
        });

    } catch (error) {
        console.error("Signin error:", error);

        return res.status(500).json({
            error: "Internal server error"
        });
    }
});

adminRouter.post("/challenges",adminMiddleware, async (req, res) => {
    
})

adminRouter.post("/contests",adminMiddleware, async (req, res) => {

})


adminRouter.post("/link/:challangeId/:contestId", adminMiddleware,async (req, res) => {

})

adminRouter.delete("/link/:challangeId/:contestId",adminMiddleware, async (req, res) => {

})


export default adminRouter