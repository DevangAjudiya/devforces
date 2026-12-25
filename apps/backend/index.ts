import expess from "express"

const app = expess()


app.use("/user",userRouter);
app.use("/admin",adminRouter);
app.use("contest",contestRouter);

app.listen(8080,()=>{
    console.log("you are on server 8080")
})