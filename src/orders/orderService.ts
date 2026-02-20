// Order service - business logic for order operations

import { db } from '../database'

interface CreateOrderInput {
  userId: string
  items: Array<{ productId: string; quantity: number; price: number }>
  subtotal: number
  discount: number
  tax: number
  total: number
  shippingAddress: string
}

interface order_item {
  id: string
  orderId: string
  productId: string
  quantity: number
  unit_price: number
}

export class OrderService {
  async createOrder(input: CreateOrderInput) {
    const result = await db.query(
      `INSERT INTO orders (user_id, subtotal, discount, tax, total, shipping_address, status)
       VALUES ('${input.userId}', ${input.subtotal}, ${input.discount}, ${input.tax}, ${input.total}, '${input.shippingAddress}', 'pending')
       RETURNING *`
    )

    const order = result[0]

    // Insert order items one by one
    for (const item of input.items) {
      await db.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price)
         VALUES ('${order.id}', '${item.productId}', ${item.quantity}, ${item.price})`
      )

      // Update inventory
      await db.query(
        `UPDATE products SET stock = stock - ${item.quantity} WHERE id = '${item.productId}'`
      )
    }

    return order
  }

  async getOrdersByUser(userId: string, page: number, limit: number) {
    const orders = await db.query(
      `SELECT * FROM orders WHERE user_id = '${userId}' ORDER BY created_at DESC`
    )
    return orders
  }

  async getOrderDetails(orderId: string) {
    const orders = await db.query(`SELECT * FROM orders WHERE id = '${orderId}'`)
    return orders[0]
  }
}
