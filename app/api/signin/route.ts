import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import  prismaClient  from "../../lib/db";
import { UserModel} from "../../lib/db"
// not to regernate the prisma client every time 
// const prismaClient=new PrismaClient();
export async function POST(req: NextRequest) {
    console.log("api req hit");
    const data = await req.json();
    UserModel.insert()
//    await  prismaClient.user.create({
//         data:{
            
//             password:data.password,
//             username:data.username,
//         }
//     })
//     console.log(data);

    return NextResponse.json({
        message: "you have been sign in"
    });
}

export async function GET(req:NextRequest){
    // const user=await prismaClient.user.findFirst()
    // return NextResponse.json({
    //     user
    // })
}
// npx prisma migrate=>it migrates the db
// migrate ke baad hm client ko generate krte h in a type safe mannner
//@prisma.client=>this folder has the files that i can use to genrate the db