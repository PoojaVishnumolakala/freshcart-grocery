import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name:{type:String,required:true,trim:true}, category:{type:String,required:true,index:true}, price:{type:Number,required:true,min:0}, unit:String, image:String, stock:{type:Number,default:0,min:0} },{timestamps:true});
export const Product = mongoose.model('Product', schema);

