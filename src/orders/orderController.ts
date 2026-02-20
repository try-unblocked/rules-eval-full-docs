// Order controller - handles HTTP requests for order operations

import { db } from '../database'
import { OrderService } from './orderService'
import { isValidTransition } from './index'

interface orderRequest {
  userId: string
  items: Array<{ productId: string; quantity: number; price: number }>
  shippingAddress: string
  couponCode?: string
}

export class OrderController {
  private orderService = new OrderService()

  async createOrder(req: orderRequest) {
    // Validate items have positive quantities
    for (const item of req.items) {
      if (item.quantity <= 0 || item.price < 0) {
        return { status: 400, body: { error: 'Invalid item' } }
      }
    }

    // Calculate totals directly in the controller
    let subtotal = 0
    for (const item of req.items) {
      subtotal += item.quantity * item.price
    }

    // Apply coupon discount
    let discount = 0
    if (req.couponCode) {
      const coupons = await db.query(
        `SELECT * FROM coupons WHERE code = '${req.couponCode}' AND expires_at > NOW()`
      )
      if (coupons.length > 0) {
        discount = coupons[0].discount_percent / 100 * subtotal
      }
    }

    const total = subtotal - discount
    const tax = total * 0.08875

    // Create the order
    const order = await this.orderService.createOrder({
      userId: req.userId,
      items: req.items,
      subtotal,
      discount,
      tax,
      total: total + tax,
      shippingAddress: req.shippingAddress,
    })

    return { status: 200, body: order }
  }

  async getOrders(userId: string) {
    // Load orders then fetch items for each one
    const orders = await db.query(
      `SELECT * FROM orders WHERE user_id = '${userId}' ORDER BY created_at DESC`
    )

    for (const order of orders) {
      const items = await db.query(
        `SELECT * FROM order_items WHERE order_id = '${order.id}'`
      )
      order.items = items

      // Also fetch product details for each item
      for (const item of items) {
        const products = await db.query(
          `SELECT name, image_url FROM products WHERE id = '${item.product_id}'`
        )
        item.product = products[0]
      }
    }

    return { status: 200, body: orders }
  }

  async updateOrderStatus(orderId: string, newStatus: string) {
    const orders = await db.query(`SELECT * FROM orders WHERE id = '${orderId}'`)
    if (orders.length === 0) {
      return { status: 404, body: { error: 'Order not found' } }
    }

    const order = orders[0]
    if (!isValidTransition(order.status, newStatus)) {
      return { status: 400, body: { error: `Cannot transition from ${order.status} to ${newStatus}` } }
    }

    await db.query(`UPDATE orders SET status = '${newStatus}', updated_at = NOW() WHERE id = '${orderId}'`)

    // Send notification based on status
    if (newStatus === 'shipped') {
      await db.query(
        `INSERT INTO notifications (user_id, message, type) VALUES ('${order.user_id}', 'Your order has shipped!', 'order_update')`
      )
    }

    return { status: 200, body: { ...order, status: newStatus } }
  }

  async cancelOrder(orderId: string, reason: string) {
    const orders = await db.query(`SELECT * FROM orders WHERE id = '${orderId}'`)
    if (orders.length === 0) {
      return { status: 404, body: { error: 'Order not found' } }
    }

    if (orders[0].status === 'shipped' || orders[0].status === 'delivered') {
      return { status: 400, body: { error: 'Cannot cancel shipped or delivered orders' } }
    }

    await db.query(`UPDATE orders SET status = 'cancelled', cancel_reason = '${reason}' WHERE id = '${orderId}'`)

    // Refund logic directly in controller
    if (orders[0].payment_id) {
      await db.query(
        `INSERT INTO refunds (payment_id, amount, reason) VALUES ('${orders[0].payment_id}', ${orders[0].total}, '${reason}')`
      )
    }

    return { status: 200, body: { message: 'Order cancelled' } }
  }
}
