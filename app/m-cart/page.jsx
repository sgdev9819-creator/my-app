"use client"
import Link from "next/link"
import MobNavber from "./mobile-nav"
import Navber from "./m-c-nav"
import { useState } from "react"
import {useStore} from "../context/StoreContext"
export default function Mcart() {
    const[isdropdown,setisdropdown] = useState(null)
const{
    cart =[],
    cartTotal = 0,
    updateQuantity,
    removeCart
    
}=useStore()
const[confimation,setconfimation] = useState()

const fermentedTotal = (Number(cartTotal) || 0).toLocaleString(undefined,{
    minimumFractionDigits:2,
    maximumFractionDigits:2

})
const  handleClick = () =>{
    setconfimation(true)
    setTimeout(() => setconfimation(false),4000);
}
const handledrop =(id)=>{ setisdropdown((prev)=>(prev === id ? null:id))}



if(cart.length === 0 && !confimation){ 


    return (
        <div className="relative flex flex-col w-full ">

            <Navber/>

            <div className="relative top-[3rem]">
            <h3 className="text-white font-normal text-[47px] ml-21
            mt-5">

                Your bag is empty
            </h3>
            <p className="17">
                Free delivary andd returns
            </p>
            <Link
                href="/iPhone"
                className="ml-21 text-[17px] font-light text-blue-400 hover:underline">Continue shoping</Link>
        </div>
        </div>
    )
}
return(
    <div className={`relative flex w-full flex-col`}>
    {confimation && (
        <div 
        role="status"
        className="animation-slide-down fixed top-[3rem] left-[33rem] w-[350px] h-[3rem]  gap-3.5 rounded-[22px] bg-white/5 px-6 py-4 shadow-xl backdrop-blur-[10px] text-white flex flex-row "
        >
            <div className={`flex flex-row gap-[3px] transition-all duration-1000 ${confimation? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}`}>
                <span className=" flex h-[18px] w-[18px] shrink-0 rounded-full border-1 border-[#34c759] text-[15px] font-light hover:border-green-100">

            </span>
             <p className="text-[14px] font-light ">
        Checkout Ready
                </p>
            </div>
            
            <div className={`flex flex-row  transition-all duration-1000 ${confimation? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}`}>
               
                <p className="text-white font-light text-[14px] white/90">
             Bag total: ${fermentedTotal}
                </p>
            </div>
            </div>
    )

        }

        <div className="flex flex-col w-full px-[20px]  lg:px-[85px] relative  ">
<div className="hidden lg:block absolute top-0 left-0 w-full z-50">
    <Navber />
</div>
     <div className="block lg:hidden absolute top-0 left-0 w-full z-40">
    <MobNavber/>
</div>



       <div className="relative top-[7rem] flex flex-col gap-4 w-full justify-center items-center font-light text-white">
            <h2 className="text-[28px] lg:text-[47px] text-white  ">
             Your bag total is ${fermentedTotal}
                </h2>
           <p className="text-[14px] lg:text-[17px] text-white ">
                Free delivary and returns
            </p>
                <button 
                onClick={handleClick}
                className="px-[2rem] py-[0.7rem] inline-flex justify-center items-center  text-[14px]  lg:text-[17px] text-white bg-blue-700 relative rounded-[22px]">
                    Checkout
                </button>

</div>
                <div className="flex flex-col pb-[4rem] mt-[10rem] w-full h-max">
                    {cart.map((item,idx)=>{
                   const qty = Number(item.quantity || 1)
                   
                   const lineTotal = ((Number(item.tag) || 0) * qty).toLocaleString(undefined,{
                    minimumFractionDigits:2,
                    maximumFractionDigits:2
                   })
             const currentQty = Number(item.quantity) || 1
                
                    return(
         <div 
         key={idx}
         className="w-full flex flex-row relative  py-[0.5rem] border-b border-white/20  shrink-0 ">
            <div className="flex flex-col relative gap-[8px] justify-center items-center">

                <div className="shrink-0 flex object-contain relative ">
                    <img src={item.image} alt={idx} className="w-[80px] h-[80px] lg:w-[150px] lg:h-[150px]  object-contain rounded-[20px]" />
                </div>

                <button
                 onClick={ ()=> handledrop(item.id)}
                 className="text-[14px] text-white/80 font-light flex flex-row justify-center items-center hover:text-white ">
                    Qty: {currentQty}
                </button>
                {isdropdown === item.id && (
                
                <div className={`${isdropdown ? "dropdown":"not-dropdown"}`}>
                    {[1,2,3,4,5,6,7,8,9,10].map((num,index)=>{

                        const isSelected = qty === num 
                        return(
<button 
                        key={index}
                        onClick={()=>{
                            updateQuantity(item.id,num)
                            setisdropdown(null)
                        }}
                        className={`inline-flex justify-center backdrop-blur-[120px] items-center px-[2rem] py-[0.7rem] rounded-[8px]  w-[11px] h-[11px] lg:w-[20px] lg:h-[20px]   font-light text-white text-[12px] hover:bg-[rgba(0,0,0,0.7)] transition-colors ${
                            isSelected ? "bg-blue-700 hover:bg-blue-700":"bg-[rgb(19,19,19)] "
                        }`}>
                            {num}
                        </button>
                
                    )
                }
                
                        )}
                        
                </div>
                )}
            </div>


       <div className="flex flex-col gap-[2rem] w-[320px] lg:w-[280px] relative  left-[5%] lg:left-[2%]  text-white justify-center items-center">
        <h2 className=" text-[20px] lg:text-[27px] font-normal ">
            {item.name}
        </h2>
        <p className="text-[14px] lg:text-[17px] font-light">
            Order today. Delivers Free 
        </p>
       </div>


          <div className="flex flex-col relative left-[46%] w-[100px] font-light text-white justify-center items-center">
            <p className="text-[17px] ">
                ${lineTotal}
            </p>
            <button
            onClick={()=> removeCart(item.cartkey)}
            className="w-max h-max p-[4px] inline-flex justify-center items-center font-light text-white/80  hover:text-red-600">
                remove
            </button>
          </div>    
         </div>
                    )}
                    )}
                  
                </div>

                <div className="  flex flex-col gap-[1rem] relative text-[27px] top-[14rem] left-[73%] text-white font-light w-max">
                    <div className="flex flex-row gap-[5px] ">
                        <p className="">Subtotal</p>
                        <p className="">${fermentedTotal}</p>
                        </div>
                        <div className="flex flex-row  gap-[5px] ">
                            <p>Shipping </p>
                            <p>Free</p>
                            </div>
                            <div className="flex flex-row gap-[5px]   ">
                                <p>Estimated\ tax</p>
                                <p>$0.00</p>
                                </div>
                                <div
                                 className="bg-blue-700 px-[2rem] py-[0.7rem] rounded-[22px] inline-flex text-white items-center justify-center text-[14px] w-full lg:text-[17px] lg:w-[310px]">
                                 <button 
                                 onClick={handleClick}
                                 className="border-hidden pointer ">
                                     Checkout 
                                 </button>
                                    
                                </div>
                            </div>
                        
            
        </div>
    </div>
)
}