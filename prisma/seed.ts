// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpa a tabela (opcional)
  await prisma.product.deleteMany();
  console.log('🗑️  Tabela limpa');

  // Cria produtos iniciais
  const products = await prisma.product.createMany({
    data: [
      {
        title: 'Notebook Gamer',
        name: 'Notebook Gamer Pro',
        description: 'Notebook com RTX 4060, 16GB RAM, SSD 1TB',
        email: 'vendas@techstore.com',
        price: 7500.00,
        category: 'Eletrônicos',
        stock: 15
      },
      {
        title: 'Smartphone Premium',
        name: 'Smartphone XYZ',
        description: 'Celular 256GB, câmera 108MP, tela 6.7"',
        email: 'contato@mobile.com',
        price: 4200.00,
        category: 'Eletrônicos',
        stock: 22
      },
      {
        title: 'Mesa Escritório',
        name: 'Mesa Executiva',
        description: 'Mesa de madeira com 4 gavetas',
        email: 'moveis@office.com',
        price: 899.90,
        category: 'Móveis',
        stock: 8
      },
      {
        title: 'Cadeira Ergonômica',
        name: 'Cadeira Premium',
        description: 'Cadeira com apoio lombar ajustável',
        email: 'ergonomia@confort.com',
        price: 1250.00,
        category: 'Móveis',
        stock: 12
      },
      {
        title: 'Monitor 4K',
        name: 'Monitor Profissional',
        description: 'Monitor 27" 4K UHD, 144Hz',
        email: 'monitores@display.com',
        price: 2200.00,
        category: 'Eletrônicos',
        stock: 10
      }
    ]
  });

  console.log(`✅ ${products.count} produtos criados com sucesso!`);
  console.log('\n📊 Produtos disponíveis:');
  
  const allProducts = await prisma.product.findMany();
  allProducts.forEach((p: any) => {
    console.log(`  ${p.id}. ${p.title} - R$ ${p.price?.toFixed(2)}`);
  });
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });