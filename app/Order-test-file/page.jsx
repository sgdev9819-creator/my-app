"use client"
import Navber from "./o-t-nav"
import Link from "next/link"
import {useStore} from "../context/StoreContext"
import { address } from "framer-motion/client"

export default function Orderpage(){

 
    return(
        <div className="relative bg-black min-h-screen flex flex-col w-full ">
            <Navber/>
            <div className="relative top-[3rem] flex flex-col w-full  ml-[11.3rem] ">
                 <h3 className="text-white font-light text-[40px] mt-5">
                Your order will be up soon...
            </h3>
            <Link href="/Mac"
            className="mt-[1rem] text-[17px] font-light text-blue-400 hover:underline"
            >
            Contenue Shoping
            </Link>
        </div>
            
          
        </div>
    )
}