import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create categories if they don't exist
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Technology' },
      update: {},
      create: {
        name: 'Technology',
        description: 'Posts about technology and software development'
      }
    }),
    prisma.category.upsert({
      where: { name: 'Lifestyle' },
      update: {},
      create: {
        name: 'Lifestyle',
        description: 'Posts about lifestyle and personal development'
      }
    }),
    prisma.category.upsert({
      where: { name: 'Travel' },
      update: {},
      create: {
        name: 'Travel',
        description: 'Posts about travel and adventures'
      }
    })
  ]);

  // Create a demo user if it doesn't exist
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      password: await bcrypt.hash('demo123', 10)
    }
  });

  // Create sample posts
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        title: 'Getting Started with Next.js',
        content: `
# Getting Started with Next.js

Next.js is a powerful framework for building React applications. It provides features like:

- Server-side rendering
- Static site generation
- API routes
- File-system based routing

## Why Next.js?

Next.js makes it easy to build production-ready React applications. It has excellent developer experience and many built-in features.

### Key Features

1. Zero Configuration
2. Hybrid Static & Server Rendering
3. TypeScript Support
4. Fast Refresh
5. File-system Routing

Start building your next project with Next.js!
        `,
        published: true,
        author: {
          connect: { email: demoUser.email }
        },
        category: {
          connect: { id: categories[0].id }
        }
      }
    }),
    prisma.post.create({
      data: {
        title: '5 Tips for Better Work-Life Balance',
        content: `
# 5 Tips for Better Work-Life Balance

Maintaining a healthy work-life balance is crucial for both your professional success and personal well-being.

## 1. Set Clear Boundaries

Define your working hours and stick to them. Learn to say no to work-related requests outside these hours.

## 2. Take Regular Breaks

Step away from your desk regularly. Short breaks can help maintain productivity and reduce stress.

## 3. Practice Self-Care

Make time for exercise, healthy eating, and adequate sleep. Your physical health affects your mental well-being.

## 4. Prioritize Tasks

Focus on what's important. Not everything needs immediate attention.

## 5. Make Time for Hobbies

Pursue interests outside of work. This helps maintain perspective and reduces stress.
        `,
        published: true,
        author: {
          connect: { email: demoUser.email }
        },
        category: {
          connect: { id: categories[1].id }
        }
      }
    }),
    prisma.post.create({
      data: {
        title: 'Exploring Hidden Gems in Japan',
        content: `
# Exploring Hidden Gems in Japan

Japan is full of amazing places off the beaten path. Here are some lesser-known destinations worth visiting.

## 1. Naoshima Art Island

A small island dedicated to contemporary art, featuring outdoor installations and museums.

## 2. Yakushima Forest

Ancient cedar forests that inspired Studio Ghibli's Princess Mononoke.

## 3. Kanazawa

A historic city known for traditional gardens, samurai districts, and amazing seafood.

## 4. Kurashiki

A preserved canal town with traditional warehouses converted into museums and cafes.

## 5. Mount Koya

A sacred mountain with over 100 temples, offering unique temple stays.

Plan your next Japan trip to include these amazing locations!
        `,
        published: true,
        author: {
          connect: { email: demoUser.email }
        },
        category: {
          connect: { id: categories[2].id }
        }
      }
    })
  ]);

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 