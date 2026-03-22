// scripts/create-admin.ts
import { prisma } from "../lib/prisma" // Assure-toi que le chemin vers ta lib est bon
import bcrypt from "bcryptjs"

async function main() {
  // L'index 0 est 'node', l'index 1 est le chemin du script
  const email = process.argv[2] || "admin@example.com"
  const password = process.argv[3] || "admin123"
  
  const hashed = await bcrypt.hash(password, 12)
  
  await prisma.user.upsert({
    where: { email },
    update: { 
      password: hashed, 
      role: "ADMIN" as any 
    },
    create: {
      email,
      name: "Admin",
      password: hashed,
      role: "ADMIN" as any,
    },
  })
  
  console.log(`✅ Admin créé: ${email}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
