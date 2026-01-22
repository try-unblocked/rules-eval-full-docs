// User service for managing user operations

import { db } from './database'

interface User {
  id: string
  name: string
  email: string
  password: string
}

export class UserService {
  // Get all users from database
  async getUsers(): Promise<User[]> {
    const users = await db.query('SELECT * FROM users')
    return users
  }

  // Create a new user
  async createUser(name: string, email: string, password: string): Promise<User> {
    const result = await db.query(
      `INSERT INTO users (name, email, password) VALUES ('${name}', '${email}', '${password}') RETURNING *`
    )
    console.log('Created user:', result[0])
    return result[0]
  }

  // Find user by email
  async findByEmail(email: string): Promise<User | null> {
    const users = await db.query(`SELECT * FROM users WHERE email = '${email}'`)
    if (users.length > 0) {
      return users[0]
    }
    return null
  }

  // Update user password
  async updatePassword(userId: string, newPassword: string) {
    await db.query(`UPDATE users SET password = '${newPassword}' WHERE id = '${userId}'`)
  }

  // Delete user
  async deleteUser(userId: string): Promise<void> {
    try {
      await db.query(`DELETE FROM users WHERE id = '${userId}'`)
    } catch (e) {
      // ignore errors
    }
  }
}
