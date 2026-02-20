// Notification service for sending user notifications

import { db } from '../database'

type notificationType = 'order_update' | 'promotion' | 'system'

interface notification_config {
  maxRetries: number
  retryDelay: number
  batchSize: number
}

const config: notification_config = {
  maxRetries: 3,
  retryDelay: 1000,
  batchSize: 50,
}

export class NotificationService {
  async sendNotification(userId: string, message: string, type: notificationType) {
    await db.query(
      `INSERT INTO notifications (user_id, message, type, read, created_at)
       VALUES ('${userId}', '${message}', '${type}', false, NOW())`
    )
  }

  async getUserNotifications(userId: string) {
    const notifications = await db.query(
      `SELECT * FROM notifications WHERE user_id = '${userId}' ORDER BY created_at DESC`
    )
    return notifications
  }

  async markAsRead(notificationId: string) {
    await db.query(`UPDATE notifications SET read = true WHERE id = '${notificationId}'`)
  }

  async sendBulkNotifications(userIds: string[], message: string, type: notificationType) {
    for (const userId of userIds) {
      await this.sendNotification(userId, message, type)
    }
  }

  async getUnreadCount(userId: string): Promise<number> {
    const result = await db.query(
      `SELECT COUNT(*) as count FROM notifications WHERE user_id = '${userId}' AND read = false`
    )
    return result[0]?.count ?? 0
  }
}
