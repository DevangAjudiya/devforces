import expess from "express"
import userRouter from "./routes/user"
import adminRouter from "./routes/admin"
import contestRouter from "./routes/contest"
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();
const app = expess()
app.use(cors())
app.use(expess.json())

app.use("/user",userRouter);
app.use("/admin",adminRouter);
app.use("/contest",contestRouter);

app.listen(8080,()=>{
    console.log("you are on server 8080")
})