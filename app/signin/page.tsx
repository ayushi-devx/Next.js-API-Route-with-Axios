

































"use client"

import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"


export default function Signin(){
    const[password,setpass]=useState("")
    const[username,setuser]=useState("")
    const router=useRouter()
    return <div className="h-screen w-screen flex items-center justify-center">
        <div className="border  p-2">
            <input type="text" placeholder="username" onChange={(e)=>setuser(e.target.value)} />
            <input type="password" placeholder="password" onChange={(e)=>setpass(e.target.value)}/>
            <button onClick={async()=>{
                console.log(username)
                console.log(password)
               await  axios.post("http://localhost:3000/api/signin", {

                 username,
                password
            })
                router.push("/signup")
            }}>Sign in</button>
         </div>
    </div>
}