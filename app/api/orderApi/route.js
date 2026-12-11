import { NextResponse } from "next/server"
import { Resend } from "resend"


export async function POST(request) {
   const resendApi = process.env.RESEND_API_KEY
const resend = new Resend(resendApi)

  try {
    const body = await request.json()
    const { customer, items, summery } = body

    if (
      !customer?.fullname?.trim() ||
      !customer?.email?.trim() ||
      !customer?.address?.trim() ||
      !customer?.phone?.trim()
    ) {
      return NextResponse.json(
        { message: "Missing required contact or address details." },
        { status: 400 }
      )
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "Cannot create order with empty cart" },
        { status: 400 }
      )
    }

    const orderId = `ORD-${Date.now().toString().slice(-6)}`
    const itemeLines = items
      .map((item) => {
        const name = item.name || item.title || "item"
        const unitPrice = Number(item.tag) || 0
        const qty = Number(item.quantity) || 1
        return `. ${name} (x${qty}) - $${(unitPrice * qty).toFixed(2)}`
      })
      .join("\n")

    const subtotal = Number(summery?.subtotal ?? 0)
    const estimatedTax = Number(summery?.estimatedTax ?? 0)
    const total = Number(summery?.total ?? subtotal + estimatedTax)

    const { error } = await resend.emails.send({
      from: "order <onboarding@resend.dev>",
      to: process.env.EMAIL_ADDRESS,
      replyTo: customer.email,
      subject: `new order ${orderId} from ${customer.fullname}`,
      text: [
        `ORDER ID:${orderId}`,
        `Created at ${new Date().toISOString()}`,
        "",
        "Customer details",
        `name:${customer.fullname}`,
        `Email:${customer.email}`,
        `Phone:${customer.phone}`,
        `Address:  ${customer.address}${customer.city ? `, ${customer.city}` : ""}`,
        customer.notes ? `Notes: ${customer.notes}` : "",
        "",
        "ITEM ORDERED",
        itemeLines,
        "",
        "ORDER SUMMERY",
        "",
        `Subtota:$${subtotal.toFixed(2)}`,
        "Delivery:free delivary and returns",
        `Esttmated Tax: $${estimatedTax.toFixed(2)}`,
        `Total:$${total.toFixed(2)}`,
      ]
        .filter(Boolean)
        .join("\n"),
    })

    if (error) {
      return NextResponse.json(
        { message: "failed to sens order notification email" },
        { status: 500 }
      )
    }

    return NextResponse.json(
      {
        ok: true,
        orderId,
        customer,
        items,
        summery: {
          subtotal,
          estimatedTax,
          total,
        },
        createAt: new Date().toISOString(),
      },
      { status: 201 }
    )
  } catch (err) {
    return NextResponse.json(
      { message: "invalid request payload or server error customer", err: err?.message || String(err) },
      { status: 400 }
    )
  }
}