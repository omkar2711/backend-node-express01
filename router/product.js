import { Router } from 'express'

const productRouter = Router();

productRouter.get('/', (req, res)=>{
    res.send("Product router");
})

productRouter.post('/create-product', (req, res)=>{
    res.send("created new product");
})

productRouter.get('/all-products', (req, res)=>{
    res.send("get all products");
})

export default productRouter;