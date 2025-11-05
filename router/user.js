import { Router } from 'express'

const userRouter = Router();

userRouter.get('/', (req, res)=>{
    res.send("user router");
})


userRouter.post('/create-user', (req, res)=>{
    res.send("new user created");
});

userRouter.get('/get-all-users', (req, res)=>{
    res.send("data of all users");
})


export default userRouter;