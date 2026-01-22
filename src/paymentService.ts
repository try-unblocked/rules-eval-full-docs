// Payment processing service - has intentional violations for testing

import { db } from './database'

export class PaymentService {
  // Process payment - missing error handling, SQL injection, logging secrets
  async processPayment(userId: string, amount: number, cardNumber: string) {
    // Log sensitive data (violates security rules)
    console.log(`Processing payment for user ${userId} with card ${cardNumber}`)

    // SQL injection vulnerability (violates security rules)
    const user = await db.query(`SELECT * FROM users WHERE id = '${userId}'`)

    // No try/catch (violates error handling rules)
    const result = await db.query(
      `INSERT INTO payments (user_id, amount, card) VALUES ('${userId}', ${amount}, '${cardNumber}')`
    )

    // Using let when const would work (violates code style)
    let paymentId = result[0].id

    return { paymentId, status: 'completed' }
  }

  // Deeply nested code (violates early return rule)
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
