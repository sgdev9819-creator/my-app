"use client"

import {useStore} from "../context/StoreContext"
import Link from "next/link"
import { useRef,useEffect,useState } from "react";
import Button from "./button"
export default function RecomPage(){
    const {isproducts,cart}=useStore() 

    const recommendedItems = (isproducts || []).filter((product)=> !cart.some((cartItem) => cartItem.id === product.id)).slice(0,4)

 const containerRef = useRef(null);
    const[showLeft,setshowLeft]=useState(false)
    const[showRight,setshowRight]=useState(true)

    const checkCurrentState = ()=>{
        if(containerRef.current){    
            const{scrollLeft, scrollWidth,clientWidth} = containerRef.current
            setshowLeft(scrollLeft > 10)

            setshowRight(scrollLeft < scrollWidth - clientWidth - 10)
        }     
    }
    useEffect(() =>{
        const container = containerRef.current
        if(container){
            checkCurrentState()
            container.addEventListener("scroll", checkCurrentState);
        }
    return () => {
      if (container) {
        container.removeEventListener("scroll", checkCurrentState);
      }
    };
  }, []);

    const handleLeft = ()=>{
if(containerRef.current){
    containerRef.current.scrollBy({
        left:-378,
        behavior:"smooth"
    })
}
    }
    
    const handleRight = ()=>{
if(containerRef.current){
    containerRef.current.scrollBy({
        left:378,
        behavior:"smooth"
    })
}
    }
    return(
    <div className={`bg-black w-full h-auto flex flex-col relative top-[0rem]   ${recommendedItems.length === 0 ? "py-[5rem] h-[400px]":"py-[3rem]"} `} >
        <h3 className={` text-[33px] text-white font-light relative top-[1rem] left-[11.2rem] `}>
            You might also like
            </h3>

            {recommendedItems.length === 0 && (
                <div className="flex flex-col top-[2.5rem] left-[178px] relative text-white/60 text-[24px] font-light">
                    <h3>
                     No more recommended products
                    </h3>
                    <Link href="/Store" className="text-blue-400 text-[17px] font-light hover:underline">
                    Return to Store
                    </Link>
                </div>
            )}
            {recommendedItems.length > 0 && (
               <div className="recom" ref={containerRef}>
                    {recommendedItems.map((item,index)=>(
                        <div
                            key={item.id}
                            className="cases ipad"
                            >
                         <img src={item.image} alt={item.name}
                        className="absolute w-[371px] top-4 rounded-[24px] " />
                       <div className="absolute top-[33rem] flex flex-col gap-0 w-full justify-center items-center">                        
    
                        <Link href={item.category} className="text-[28px]  text-white font-normal w-full absolute top-[0.5rem] flex justify-center items-center " >{item.name}</Link>
                         <div className="absolute top-[3.5rem] flex flex-col justify-center items-center w-full font-light text-white text-[16.5px]">
                        <span className="">
                            {item.info}
                        </span>
                        <span className="">{
                            item.info1}
                       </span>
                        </div>
 <div className="relative w-full justify-center items-center flex flex-col top-31 text-white/90 font-light  text-[12.5px]">
                 <p className=" flex  justify-center items-center w-[300px]  ">{item.price} </p>
                 <p className="">
                    {item.price1}
                 </p>
                  <p className="">
                    {item.price2}
                 </p>
</div>
              
                      </div>
                                <Button 
                         text1="Learn more"
                          text2="Buy"
                             item={item}
                               />
                             
                        </div>
                ))}
</div>

            )}
            { recommendedItems.length > 3 && (
                
<div className=" relative top-[0rem] left-[73.5rem] gap-5 flex flex-row  w-max justify-center ">

  <button 
  disabled={!showLeft}
  onClick={handleLeft}
  className={`w-max rounded-full 
      justify-center items-center inline-flex p-[11px] bg-white/90 backdrop-blur-[10px]
      ${
        showLeft?"opacity-100":"opacity-50"
      }
  `}
  
  >
<img src="che4.svg" alt="previouse" className="w-[15px] h-auto" />
    </button>


    
  <button
    disabled={!showRight}
    onClick={handleRight}
className={`w-max rounded-full 
       justify-center items-center inline-flex p-[11px] bg-white/90 backdrop-blur-[10px]
      ${showRight?"opacity-100":"opacity-30"}
  `}
    >
        <img src="che3.svg" alt="next" className="w-[15px] h-auto"/>

    </button>


</div>

            )}

        </div>
    )
}