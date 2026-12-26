import expess from "express"
import userRouter from "./routes/user"
import adminRouter from "./routes/admin"
import contestRouter from "./routes/contest"
const app = expess()


app.use("/user",userRouter);
app.use("/admin",adminRouter);
app.use("/contest",contestRouter);

app.listen(8080,()=>{
    console.log("you are on server 8080")
})