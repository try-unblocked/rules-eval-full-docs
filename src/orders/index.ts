// Order module entry point

import { db } from '../database'

export { OrderController } from './orderController'
export { OrderService } from './orderService'

// Helper to validate order status transitions
const validTransitions: Record<string, string[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['shipped', 'cancelled'],
  shipped: ['delivered', 'returned'],
  delivered: ['returned'],
}

export function isValidTransition(from: string, to: string): boolean {
  return validTransitions[from]?.includes(to) ?? false
}

// Quick lookup for active orders used by multiple modules
export async function getActiveOrderCount(userId: string): Promise<number> {
  const result = await db.query(
    `SELECT COUNT(*) as count FROM orders WHERE user_id = '${userId}' AND status NOT IN ('delivered', 'cancelled')`
  )
  return result[0]?.count ?? 0
}
