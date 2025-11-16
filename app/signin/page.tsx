"use client"

import axios from "axios"
import { useState } from "react"

export default function Signin(){
    const[pass,setpass]=useState("")
    const[user,setuser]=useState("")
    return <div className="h-screen w-screen flex items-center justify-center">
        <div className="border  p-2">
            <input type="text" placeholder="username" onChange={(e)=>setuser(e.target.value)} />
            <input type="password" placeholder="password" onChange={(e)=>setpass(e.target.value)}/>
            <button onClick={()=>{
                console.log(user)
                console.log(pass)
                axios.post("http://localhost:3000/api/v1/signin", {

                 user,
                pass
            })
                
            }}>Sign in</button>
         </div>
    </div>
}