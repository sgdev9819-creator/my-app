"use client"
import Navber from "./order-nav"
import Link from "next/link"
import { useStore } from "../context/StoreContext"
import { useState } from "react"

export default function Orderpage() {
  const [isSuccessfull, setisSuccessfull] = useState(false)
  const { cart, cartTotal, setcart, setorders, totalItems,hydrate } = useStore()
  const [form, setform] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  })
  const [status, setstatus] = useState({ type: "idle", message: "" })

  function handleaChange(e) {
    const { name, value } = e.target
    setform((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (cart.length === 0) return

    const numericTotal = Number(cartTotal) || 0
    const summery = {
      subtotal: numericTotal,
      estimatedTax: 0,
      total: numericTotal,
    }

    setstatus({ type: "submitting", message: "" })

    try {
      const res = await fetch("/api/orderApi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: cart,
          summery,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setstatus({
          type: "error",
          message: data.error || data.message || "Could not place your order. Please try again",
        })
        return
      }

      if (typeof setorders === "function") {
        setorders((prev) => [
          {
            orderId: data.orderId || `ORD${Date.now().toString().slice(-6)}`,
            createdAt: new Date().toLocaleString(),
            customer: form,
            items: cart,
            total: numericTotal,
          },
          ...prev,
        ])
      }
setisSuccessfull(true)
      setTimeout(() => {
        setcart([])
        setform({ fullname: "", email: "", phone: "", address: "", notes: "" })
        setstatus({
          type: "success",
          message: "Order confirmed! check your email for the summery.",
        })
        
      }, 2500)
    } catch {
      setstatus({
        type: "error",
        message: "Network issue while sending your order. Please try again.",
      })
    }
  }

  if (status.type === "success") {
    return (
      <div className="relative flex flex-col">
        <Navber />
        <div className="flex flex-col px-[9rem] gap-1 w-max relative top-[5rem]">
          <h3 className="text-white font-light text-[40px] mt-5">
            Thank you for your order
          </h3>
          <p className="text-[17px] text-white mt-[1rem] font-light">{status.message}</p>
          <Link
            href="#"
            className="mt-[1rem] text-[17px] font-light text-blue-400 hover:underline"
          >
            Continue Shoping
          </Link>
        </div>
      </div>
    )
  }
  if(!hydrate){ return (
    <div className="w-full min-h-screen bg-black"></div>
  )
  }
   

  if (cart.length === 0) {
    return (
      <div className="relative flex flex-col">
        <Navber />
        <div className="flex flex-col px-[9rem] gap-1 w-max relative top-[5rem]">
          <h3 className="text-white font-light text-[40px] mt-5">
            Your bag is empty
          </h3>
          <p className="text-[17px] text-white mt-[1rem] font-light">
            Add items to your bag before checking out.
          </p>
          <Link
            href="/Mac"
            className="mt-[1rem] text-[17px] font-light text-blue-400 hover:underline"
          >
            Continue Shoping
          </Link>
        </div>
      </div>
    )
  }

  const fermentedTotal = (Number(cartTotal) || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  const isSubmitting = status.type === "submitting"

  return (
    <div className="relative bg-black h-full pb-[5rem] flex flex-col w-full">
      <Navber />

      {isSuccessfull && (
        <div className="w-full h-max justify-center items-center opacity-100 visible flex">
          <div
            role="status"
            className="animation-slide-down fixed top-[3rem] z-[50] w-[350px] h-[3rem] gap-3.5 rounded-[22px] bg-white/5 px-6 py-4 shadow-xl backdrop-blur-[10px] text-white flex flex-row"
          >
            <div className="flex flex-row gap-[3px] transition-all duration-1000 cart-trxt opacity-100 visible">
              <span className="flex h-[18px] w-[18px] shrink-0 rounded-full border-1 inline-flex justify-center items-center border-[#34c759] text-[15px] font-light hover:border-green-100">
                <img src="/check.svg" className="w-[10px] h-[10px] object-contain inline-flex" />
              </span>
              <p className="text-[14px] font-light">Checkout Successesfull</p>
            </div>

            <div className="flex flex-row transition-all duration-1000 cart-trxt opacity-100 visible">
              <p className="text-white font-light text-[14px] white/90">
                Bag total: ${fermentedTotal}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="w-full min-h-screen relative top-[0px]">
        <div className="relative font-light text-[40px] top-[7rem] text-white flex flex-col lg:flex-row lg:justify-between lg:px-[9rem]">
          <h3> Summery</h3>
          <Link
            href="/m-cart"
            className="border-none text-[14px] lg:text-[17px] relative mt-[0.3rem] lg:mt-[1.5rem] w-max h-max text-blue-400 font-light hover:underline"
          >
            Edit bag
          </Link>
        </div>

        <div className="relative top-[8rem] flex flex-col lg:flex-row w-full gap-[1.5rem] justify-center items-center px-[0rem] lg:px-[9rem] lg:pb-[8rem] h-[100%]">
          <div className="w-full px-[1rem] lg:px-[0rem] lg:w-[66.7%] overflow-hidden relative flex flex-col gap-[3px] h-auto justify-start">
            {cart.map((item, idx) => {
              const qty = Number(item.quantity || 1)
              const lineTotal = ((Number(item.tag) || 0) * qty).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })
              const currentQty = Number(item.quantity) || 1

const deliverDate = item.AddedAt ? new Date(item.AddedAt):null
if(deliverDate && !Number.isNaN(deliverDate.getTime())){
    deliverDate.setDate(deliverDate.getDate() + 5)
}

              return (
                <div
                  key={item.cartkey}
                  className="w-full flex flex-row gap-4 shrink-0 border-b border-white/20 h-[70px] pb-[5px]"
                >
                  <img
                    src={item.image}
                    alt={item.id}
                    className="w-16 h-16 object-contain rounded-[10px] pb-[0.5rem] relative"
                  />
                  <div className="flex flex-row gap-[8%] w-full">
                    <div className="flex flex-col gap-[14px] w-[160px] text-white/90 font-light">
                      <Link
                        href={`/${item.category}`}
                        className="text-[12px] text-white/80 font-normal hover:text-white"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[15px] text-white">${lineTotal}</p>
                    </div>

                    <div className="relative w-[230px] flex flex-col gap-[1rem] text-white text-[10px] lg:text-[14px]">
                      <div className="flex flex-row gap-[4px] relative justify-center items-center w-[67px] lg:w-[100px]">
                        <span className="animation-palse bg-green-700 rounded-full w-[5px] h-[5px] lg:w-[7px] lg:h-[7px] justify-center items-center flex" />
                        <p className="text-white/60">Free Delivery</p>
                      </div>

                      <p key={item.AddedAt ? `${item.id}-${item.AddedAt}` : `${item.id}-${idx}`}>
                        Delivers - {deliverDate && !Number.isNaN(deliverDate.getTime())? deliverDate.toLocaleDateString([],{
                            weekday:"short",
                            month:"short",
                            year:"numeric",
                            day:"numeric",
                        }) : ""}
                      </p>
                    </div>

                    <div className="text-white relative w-max h-max p-[9px] flex flex-col gap-[4px] text-white/80 font-light pl-[4.5rem]">
                      <div className="flex flex-row gap-[2px]">
                        <span className="text-[12px] white/60">Qty: </span>
                        <span className="text-[12px] text-white">{currentQty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <span className="invisible hidden lg:flex lg:visible sticky h-[36rem] w-[1px] bg-white/20 top-[0rem] z-[40]" />
          <span className="visible flex lg:invisible lg:hidden relative h-[1px] w-full bg-white/20 top-[8rem] z-[40]" />

          <div className="w-full px-[1rem] lg:w-[33%] sticky lg:self-start top-[0.5rem] flex flex-col gap-[3px] h-screen">
            <form onSubmit={handleSubmit} className="w-full h-full flex flex-col lg:px-[1rem]">
              <div className="flex flex-col gap-[0.4rem] relative top-[3rem] text-white font-light text-[32px]">
                <h3>Checkout</h3>
                <p className="text-[17px] text-white/60">
                  Enter your contact and delivery details to complete your order.
                </p>
              </div>
              <div className="w-full relative top-[5rem] flex flex-col gap-[0.5rem] text-white font-light text-[14px] z-[5]">
                <input
                  type="text"
                  name="fullname"
                  required
                  placeholder="Full name"
                  onChange={handleaChange}
                  value={form.fullname}
                  className="input-filds"
                />

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email address"
                  onChange={handleaChange}
                  value={form.email}
                  className="input-filds"
                />

                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone number"
                  onChange={handleaChange}
                  value={form.phone}
                  className="input-filds"
                />

                <textarea
                  name="address"
                  rows={3}
                  required
                  placeholder="Address"
                  onChange={handleaChange}
                  value={form.address}
                  className="border-1 border-white/20 rounded-[8px] px-[0.5rem] py-[0.5rem] resize-none"
                />

                <input
                  type="text"
                  name="notes"
                  placeholder="Delivery notes (optional)"
                  onChange={handleaChange}
                  value={form.notes}
                  className="input-filds"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full p-[0.5rem] py-[0.8rem] rounded-[22px] justify-center items-center flex text-white font-light relative bg-blue-700 top-[8rem]"
              >
                {isSubmitting ? "Sending order..." : "Place order"}
              </button>
              {status.type === "error" && <p className="text-red-400 mt-4">{status.message}</p>}
            </form>
          </div>
        </div>
      </div>

      <span className="relative h-[1px] w-full bg-white/20 top-[8rem] z-[40]" />
      <div className="flex flex-col gap-[1.3rem] relative text-[24px] py-[2rem] bg-black w-full text-white font-normal top-[8rem]">
        <div className="flex flex-col relative w-[300px] ml-[59%] lg:ml-[10.5%]">
          <div className="flex text-[17px] lg:text-[24px] flex-row justify-between w-[300px]">
            <p className="text-[17px] lg:text-[24px] text-white/60">Subtotal</p>
            <p>${fermentedTotal}</p>
          </div>
          <div className="flex flex-row text-white/60 justify-between w-[300px] gap-[5px] text-[17px] lg:text-[24px]">
            <p className="w-[150px]">Shipping</p>
            <p className="text-white">Free</p>
          </div>
          <div className="flex flex-row gap-[5px] justify-between w-[300px] text-[17px] lg:text-[24px]">
            <p className="text-white/60 w-[150px]">Estimated tax</p>
            <p>$0.00</p>
          </div>
          <span className="relative h-[1px] w-full bg-white/20 top-[1rem] z-[40]" />
          <div className="mt-[1rem] py-[0.7rem] flex flex-row text-white items-center justify-between text-[17px] w-full lg:text-[28px] lg:w-full">
            <div className="flex flex-row gap-[6px]">
              <button type="button" className="border-hidden pointer text-white/60">
                Total
              </button>
              {totalItems > 0 && (
                <span className="lg:items-center lg:justify-center inline-flex text-white z-50 transition-all duration-300">
                  {` (${totalItems > 99 ? "99+" : totalItems})`}
                </span>
              )}
            </div>

            <p>${fermentedTotal}</p>
          </div>
        </div>
      </div>

      <button type="button" className="absolute top-[300rem]">path</button>
    </div>
  )
}