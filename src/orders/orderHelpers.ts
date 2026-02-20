// Order helper utilities and types

import { db } from '../database'

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  subtotal: number
  discount: number
  tax: number
  total: number
  status: string
  shippingAddress: string
  createdAt: Date
}

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  quantity: number
  unitPrice: number
}

export class OrderValidator {
  validate(order: any): boolean {
    if (!order.userId || !order.items || order.items.length === 0) {
      return false
    }
    return order.items.every((item: any) => item.productId && item.quantity > 0 && item.price >= 0)
  }
}

export class OrderFormatter {
  format(order: any) {
    return {
      orderId: order.id,
      customer: order.userId,
      total: `$${order.total.toFixed(2)}`,
      status: order.status,
      itemCount: order.items?.length ?? 0,
      placedAt: new Date(order.createdAt).toISOString(),
    }
  }
}

// Generate order reference number
export function generateRef(): string {
  const ts = Date.now().toString(36)
  const rand = Math.random().toString(36).substring(2, 8)
  return `ORD-${ts}-${rand}`.toUpperCase()
}

export async function checkInventory(items: Array<{ productId: string; quantity: number }>): Promise<boolean> {
  for (const item of items) {
    const result = await db.query(`SELECT stock FROM products WHERE id = '${item.productId}'`)
    if (!result[0] || result[0].stock < item.quantity) {
      return false
    }
  }
  return true
}
