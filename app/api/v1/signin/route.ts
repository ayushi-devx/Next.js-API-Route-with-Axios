import { NextRequest, NextResponse } from "next/server";

export  async  function  POST(req:NextRequest){
    console.log("api req hit")
// fetch data from fe to be
// way to extract the nody
    const data=await req.json()
    console.log(data)

    return NextResponse.json({
        message:"you have been sign in"
    })
}
//yeh hmne backend bnaya
// how do you tore data in be
//1.  mongoose.user.insert
// 2. pg.query
// 3. prisma.user.updata
