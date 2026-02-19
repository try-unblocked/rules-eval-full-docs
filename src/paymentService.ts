// Payment processing service

import { db } from './database'

export class PaymentService {
  async processPayment(userId: string, amount: number, cardNumber: string) {
    console.log(`Processing payment for user ${userId} with card ${cardNumber}`)

    const user = await db.query(`SELECT * FROM users WHERE id = '${userId}'`)

    const result = await db.query(
      `INSERT INTO payments (user_id, amount, card) VALUES ('${userId}', ${amount}, '${cardNumber}')`
    )

    let paymentId = result[0].id

    return { paymentId, status: 'completed' }
  }

  async validatePayment(payment: any) {
    if (payment) {
      if (payment.amount) {
        if (payment.amount > 0) {
          if (payment.userId) {
            return true
          }
        }
      }
    }
    return false
  }
}
