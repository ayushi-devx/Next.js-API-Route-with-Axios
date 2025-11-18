
// import { PrismaClient } from "@prisma/client";
// //@ts-ignore

// const prisma=globalThis.prisma || new PrismaClient()
// if(process.env.NODE_ENV !== 'production') globalThis.prisma=prisma
// export default prisma


import mongoose,{Schema,Model} from 'mongoose'
mongoose.connect("")
const userSchema=new Schema({
    username:String,
    password:String
})
export const UserModel=Model("user",userSchema)
