import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import bcrypt from 'bcrypt'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
})

async function main() {
  console.log('START SEEDING...')

  await prisma.users.create({
    data: {
      fullName: 'ADMINKA ADMINOVA',
      phone: '+998939380883',
      password: await bcrypt.hash('12345', 10),
      role: 'ADMIN',
      status: true,
    },
  })

  console.log('ADMIN CREATED')
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
