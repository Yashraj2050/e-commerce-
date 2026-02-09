import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'keyboards' },
      update: {},
      create: {
        name: 'Keyboards',
        slug: 'keyboards',
        description: 'Mechanical and membrane keyboards for gaming',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'mice' },
      update: {},
      create: {
        name: 'Mice',
        slug: 'mice',
        description: 'High-precision gaming mice with customizable DPI',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'headsets' },
      update: {},
      create: {
        name: 'Headsets',
        slug: 'headsets',
        description: 'Immersive audio with surround sound',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'monitors' },
      update: {},
      create: {
        name: 'Monitors',
        slug: 'monitors',
        description: 'High-refresh rate gaming monitors',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'controllers' },
      update: {},
      create: {
        name: 'Controllers',
        slug: 'controllers',
        description: 'Game controllers for PC and console',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'accessories' },
      update: {},
      create: {
        name: 'Accessories',
        slug: 'accessories',
        description: 'Gaming accessories and peripherals',
      },
    }),
  ]);

  console.log('Categories created');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@gamegear.com' },
    update: {},
    create: {
      email: 'admin@gamegear.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  });

  console.log('Admin user created');

  // Create demo user
  const demoPassword = await bcrypt.hash('demo123', 12);

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@gamegear.com' },
    update: {},
    create: {
      email: 'demo@gamegear.com',
      password: demoPassword,
      name: 'Demo User',
      role: 'user',
    },
  });

  // Create cart for demo user
  await prisma.cart.upsert({
    where: { userId: demoUser.id },
    update: {},
    create: {
      userId: demoUser.id,
    },
  });

  console.log('Demo user created');

  // Create products
  const products = await Promise.all([
    // Keyboards
    prisma.product.upsert({
      where: { sku: 'KB-001' },
      update: {},
      create: {
        name: 'Pro Gaming Keyboard RGB',
        slug: 'pro-gaming-keyboard-rgb',
        description: 'Mechanical gaming keyboard with customizable RGB backlighting, Cherry MX switches, and programmable macro keys. Built for competitive gaming with ultra-fast response times and durable construction.',
        price: 149.99,
        comparePrice: 199.99,
        categoryId: categories[0].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/keyboard-1.jpg', '/keyboard-2.jpg', '/keyboard-3.jpg', '/keyboard-4.jpg']),
        stock: 15,
        featured: true,
        tags: JSON.stringify(['rgb', 'mechanical', 'wireless', 'gaming']),
        sku: 'KB-001',
        rating: 4.8,
        reviewCount: 234,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'KB-002' },
      update: {},
      create: {
        name: 'Compact 60% Mechanical Keyboard',
        slug: 'compact-60-mechanical-keyboard',
        description: 'Compact 60% layout mechanical keyboard with hot-swappable switches. Perfect for minimalist setups and competitive gaming.',
        price: 99.99,
        categoryId: categories[0].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/keyboard-compact.jpg']),
        stock: 25,
        featured: false,
        tags: JSON.stringify(['mechanical', 'compact', 'hot-swappable']),
        sku: 'KB-002',
        rating: 4.6,
        reviewCount: 156,
      },
    }),
    // Mice
    prisma.product.upsert({
      where: { sku: 'MS-001' },
      update: {},
      create: {
        name: 'Wireless Gaming Mouse',
        slug: 'wireless-gaming-mouse',
        description: 'High-precision wireless gaming mouse with 16000 DPI sensor, customizable weights, and programmable buttons. Ergonomic design for extended gaming sessions.',
        price: 89.99,
        comparePrice: 119.99,
        categoryId: categories[1].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/mouse-1.jpg', '/mouse-2.jpg', '/mouse-3.jpg']),
        stock: 23,
        featured: true,
        tags: JSON.stringify(['wireless', 'gaming', 'dpi', 'ergonomic']),
        sku: 'MS-001',
        rating: 4.9,
        reviewCount: 456,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'MS-002' },
      update: {},
      create: {
        name: 'Lightweight Pro Gaming Mouse',
        slug: 'lightweight-pro-gaming-mouse',
        description: 'Ultra-lightweight gaming mouse weighing only 58g. Perfect for FPS gamers who need quick movements.',
        price: 79.99,
        categoryId: categories[1].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/mouse-lightweight.jpg']),
        stock: 35,
        featured: false,
        tags: JSON.stringify(['lightweight', 'fps', 'gaming']),
        sku: 'MS-002',
        rating: 4.7,
        reviewCount: 289,
      },
    }),
    // Headsets
    prisma.product.upsert({
      where: { sku: 'HS-001' },
      update: {},
      create: {
        name: 'Pro Gaming Headset',
        slug: 'pro-gaming-headset',
        description: 'Premium gaming headset with 7.1 surround sound, noise-canceling microphone, and comfortable memory foam ear cushions. Immerse yourself in your games with crystal-clear audio.',
        price: 129.99,
        comparePrice: 159.99,
        categoryId: categories[2].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/headset-1.jpg', '/headset-2.jpg', '/headset-3.jpg']),
        stock: 8,
        featured: true,
        tags: JSON.stringify(['7.1', 'wireless', 'gaming', 'noise-canceling']),
        sku: 'HS-001',
        rating: 4.7,
        reviewCount: 189,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'HS-002' },
      update: {},
      create: {
        name: 'Gaming Earbuds',
        slug: 'gaming-earbuds',
        description: 'Low-latency gaming earbuds with active noise cancellation and 24-hour battery life.',
        price: 79.99,
        categoryId: categories[2].id,
        brand: 'GameGear',
        images: JSON.stringify(['/earbuds.jpg']),
        stock: 40,
        featured: false,
        tags: JSON.stringify(['earbuds', 'wireless', 'gaming', 'noise-canceling']),
        sku: 'HS-002',
        rating: 4.5,
        reviewCount: 123,
      },
    }),
    // Monitors
    prisma.product.upsert({
      where: { sku: 'MN-001' },
      update: {},
      create: {
        name: '4K Gaming Monitor',
        slug: '4k-gaming-monitor',
        description: '27-inch 4K gaming monitor with 144Hz refresh rate, 1ms response time, and HDR support. Experience games in stunning detail with vibrant colors and smooth motion.',
        price: 499.99,
        comparePrice: 649.99,
        categoryId: categories[3].id,
        brand: 'GameGear Ultra',
        images: JSON.stringify(['/monitor-1.jpg', '/monitor-2.jpg', '/monitor-3.jpg']),
        stock: 5,
        featured: true,
        tags: JSON.stringify(['4k', '144hz', 'gaming', 'hdr']),
        sku: 'MN-001',
        rating: 4.9,
        reviewCount: 567,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'MN-002' },
      update: {},
      create: {
        name: '144Hz Curved Gaming Monitor',
        slug: '144hz-curved-gaming-monitor',
        description: '27-inch curved gaming monitor with 144Hz refresh rate and 1ms response time. Immerse yourself in your games with the curved display.',
        price: 299.99,
        categoryId: categories[3].id,
        brand: 'GameGear',
        images: JSON.stringify(['/monitor-curved.jpg']),
        stock: 12,
        featured: false,
        tags: JSON.stringify(['curved', '144hz', 'gaming']),
        sku: 'MN-002',
        rating: 4.6,
        reviewCount: 234,
      },
    }),
    // Controllers
    prisma.product.upsert({
      where: { sku: 'CT-001' },
      update: {},
      create: {
        name: 'Gaming Controller Pro',
        slug: 'gaming-controller-pro',
        description: 'Professional-grade gaming controller with haptic feedback, adaptive triggers, and customizable button mapping. Compatible with PC and console.',
        price: 79.99,
        comparePrice: 99.99,
        categoryId: categories[4].id,
        brand: 'GameGear Pro',
        images: JSON.stringify(['/controller-1.jpg', '/controller-2.jpg', '/controller-3.jpg']),
        stock: 30,
        featured: true,
        tags: JSON.stringify(['controller', 'wireless', 'gaming', 'haptic']),
        sku: 'CT-001',
        rating: 4.6,
        reviewCount: 345,
      },
    }),
    // Accessories
    prisma.product.upsert({
      where: { sku: 'AC-001' },
      update: {},
      create: {
        name: 'Gaming Mousepad XL',
        slug: 'gaming-mousepad-xl',
        description: 'Extra-large gaming mousepad with smooth surface for precise tracking and anti-slip rubber base. Perfect for low DPI gamers who need maximum space.',
        price: 29.99,
        comparePrice: 39.99,
        categoryId: categories[5].id,
        brand: 'GameGear',
        images: JSON.stringify(['/mousepad-xl.jpg']),
        stock: 50,
        featured: false,
        tags: JSON.stringify(['mousepad', 'gaming', 'xl', 'anti-slip']),
        sku: 'AC-001',
        rating: 4.5,
        reviewCount: 234,
      },
    }),
    prisma.product.upsert({
      where: { sku: 'AC-002' },
      update: {},
      create: {
        name: 'Gaming Headphone Stand',
        slug: 'gaming-headphone-stand',
        description: 'RGB headphone stand with USB hub and 3.5mm audio pass-through. Keep your headset organized and ready for action.',
        price: 49.99,
        categoryId: categories[5].id,
        brand: 'GameGear',
        images: JSON.stringify(['/headphone-stand.jpg']),
        stock: 20,
        featured: false,
        tags: JSON.stringify(['stand', 'rgb', 'gaming', 'usb-hub']),
        sku: 'AC-002',
        rating: 4.4,
        reviewCount: 87,
      },
    }),
  ]);

  console.log('Products created');

  console.log('Database seed completed successfully!');
  console.log('\nDemo Credentials:');
  console.log('Admin: admin@gamegear.com / admin123');
  console.log('User: demo@gamegear.com / demo123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
