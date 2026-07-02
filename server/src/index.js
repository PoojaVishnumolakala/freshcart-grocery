import 'dotenv/config'; import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import mongoose from 'mongoose'; import { Product } from './models/Product.js';
const app=express(); app.use(helmet()); app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'})); app.use(express.json());
app.get('/api/health',(_,res)=>res.json({status:'ok',service:'freshcart-api'}));
app.get('/api/products',async(req,res,next)=>{try{const filter=req.query.category?{category:req.query.category}:{};res.json(await Product.find(filter).sort({createdAt:-1}));}catch(e){next(e)}});
app.post('/api/products',async(req,res,next)=>{try{res.status(201).json(await Product.create(req.body));}catch(e){next(e)}});
app.use((err,req,res,next)=>res.status(err.name==='ValidationError'?400:500).json({message:err.message}));
const port=process.env.PORT||5000; if(process.env.MONGO_URI){mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`FreshCart API on ${port}`))).catch(console.error)}else if(process.env.NODE_ENV!=='test'){app.listen(port,()=>console.log(`FreshCart API demo mode on ${port}`))}
export default app;

