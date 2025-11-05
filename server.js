import express from 'express';
import userRouter from './router/user.js';
import productRouter from './router/product.js';
import authRouter from './router/auth.js';


const app = express();
const port = 3000


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/user' , userRouter);
app.use('/product' , productRouter);
app.use('/auth' , authRouter);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
