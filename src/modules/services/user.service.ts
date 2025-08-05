import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '@prisma'
import { CreateUserDTO } from '../dtos/create-user.dto'
import { LoginDTO } from '../dtos/login.dto'
import { UpdateUserDTO } from '../dtos/update-user.dto'
import { UserRepository } from '../repositories/user.repository'

const SALT_ROUNDS = 10

export const UserService = {
  async createUser(data: CreateUserDTO) {
    const hashedPassword = await bcrypt.hash(data.password, SALT_ROUNDS)
    return await UserRepository.create({ ...data, password: hashedPassword })
  },

  async login(data: LoginDTO) {
    const user = await UserRepository.findByEmail(data.email, true)
    if (!user) throw new Error('Invalid credentials')

    const passwordMatch = await bcrypt.compare(data.password, user.password)
    if (!passwordMatch) throw new Error('Invalid credentials')

    const token = jwt.sign(
      {
        userId: user.id,
        isAdmin: (user as any as { isAdmin: boolean }).isAdmin,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h' }
    )

    return token
  },

  async getUser(id: string) {
    return await UserRepository.findById(id)
  },

  async listUsers() {
    return await UserRepository.findAll()
  },

  async updateUser(id: string, data: UpdateUserDTO) {
    return await UserRepository.update(id, data)
  }
}
