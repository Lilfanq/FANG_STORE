const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

function parsePriceToCents(price) {
  const numeric = Number.parseFloat(String(price).replace(/[^0-9.]/g, ''))
  if (Number.isNaN(numeric)) {
    throw new Error(`Cannot parse price: ${price}`)
  }
  return Math.round(numeric * 100)
}

async function main() {
  const prisma = new PrismaClient()
  const { mensCatalogProducts, womensCatalogProducts } = await import('../data/catalogProducts.js')
  const allProducts = [...mensCatalogProducts, ...womensCatalogProducts]
  for (const product of allProducts) {
    const category = product.categories && product.categories.length > 0
      ? product.categories[0]
      : 'uncategorized'

    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        name: product.name,
        image: product.image,
        category,
        priceInCents: parsePriceToCents(product.price)
      },
      create: {
        id: product.id,
        name: product.name,
        image: product.image,
        category,
        priceInCents: parsePriceToCents(product.price),
        inventory: {
          create: {
            quantity: product.soldOut ? 0 : 25
          }
        }
      }
    })

    const existingInventory = await prisma.inventory.findUnique({
      where: { productId: product.id }
    })
    if (!existingInventory) {
      await prisma.inventory.create({
        data: {
          productId: product.id,
          quantity: product.soldOut ? 0 : 25
        }
      })
    }
  }

  const adminEmail = 'admin@fang.local'
  const adminExists = await prisma.user.findUnique({ where: { email: adminEmail } })
  if (!adminExists) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        fullName: 'Admin FANG',
        role: 'ADMIN',
        passwordHash: await bcrypt.hash('Admin@123456', 10)
      }
    })
  }

  await prisma.coupon.upsert({
    where: { code: 'FANG10' },
    update: { active: true, value: 10, type: 'PERCENT' },
    create: {
      code: 'FANG10',
      type: 'PERCENT',
      value: 10,
      minOrderAmount: 5000,
      usageLimit: 100
    }
  })

  await prisma.$disconnect()
  // eslint-disable-next-line no-console
  console.log('Seed completed')
}

main().catch(async (error) => {
  // eslint-disable-next-line no-console
  console.error(error)
  process.exitCode = 1
})
