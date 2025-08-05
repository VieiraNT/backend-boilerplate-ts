import { prisma } from '@prisma'
import { CreateUserDTO } from '../dtos/create-user.dto'
import { UpdateUserDTO } from '../dtos/update-user.dto'
import { userResponseSelect } from '../dtos/user-response.dto'

export const UserRepository = {
async create(data: CreateUserDTO) {
    return await prisma.user.create({ data })
  },

  async findById(id: string, includePassword = false) {
    return await prisma.user.findUnique({
      where: { id },
      select: userResponseSelect(includePassword),
    })
  },

  async findByEmail(email: string, includePassword = false) {
    return await prisma.user.findUnique({
      where: { email },
      select: userResponseSelect(includePassword),
    })
  },

  async findAll(includePassword = false) {
    return await prisma.user.findMany({
      select: userResponseSelect(includePassword),
    })
  },

  async update(id: string, data: UpdateUserDTO) {
    return await prisma.user.update({
      where: { id },
      data,
    })
  },
}
