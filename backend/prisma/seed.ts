import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const seed = async () => {
  const user = await prisma.user.create({
    data: {
      email: 'demo@daily-diary.app',
      name: 'Demo User',
      password: 'demo-password',
    },
  })

  const account = await prisma.account.create({
    data: {
      userId: user.id,
      provider: 'credentials',
      providerAccountId: user.email,
    },
  })

  const now = new Date()
  const entryOne = await prisma.diaryEntry.create({
    data: {
      userId: user.id,
      entryDate: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
      title: 'A fresh start',
      content: 'Today I set up my daily diary and logged my first entry.',
    },
  })

  const entryTwo = await prisma.diaryEntry.create({
    data: {
      userId: user.id,
      entryDate: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
      title: 'Evening reflections',
      content: 'Wrapped up the day feeling accomplished and calm.',
    },
  })

  await prisma.moodLog.createMany({
    data: [
      {
        userId: user.id,
        diaryEntryId: entryOne.id,
        mood: 'hopeful',
        intensity: 7,
        note: 'Feeling optimistic about the week ahead.',
      },
      {
        userId: user.id,
        diaryEntryId: entryTwo.id,
        mood: 'grateful',
        intensity: 8,
        note: 'Appreciated the quiet evening.',
      },
    ],
  })

  await prisma.aIAnalysis.create({
    data: {
      diaryEntryId: entryOne.id,
      summary: 'Started a new diary with a hopeful outlook for the week.',
      sentiment: 'positive',
      keywords: 'hopeful,planning,routine',
    },
  })

  await prisma.session.create({
    data: {
      userId: user.id,
      token: 'demo-session-token',
      expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  await prisma.account.update({
    where: { id: account.id },
    data: {
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
      expiresAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
    },
  })
}

seed()
  .catch((error) => {
    console.error('Seed failed', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
