"use client"

import axios from "axios"
export default function Signup(){
    
    return <div className="h-screen w-screen flex items-center justify-center">
        <div className="border  p-2">
            <input type="text"  placeholder="username" />
            <input type="password" placeholder="password" />
            <button onClick={()=>{axios.post("http://localhost:3000/signup")}}>Sign up</button>
         </div>
    </div>
}
//  npm install prisma
//npx prisma init     