// src/routes.ts
import { Router, Request, Response } from 'express';
import prisma from './prisma';

const router = Router();

// 🎯 ROTA DE TESTE
router.get('/test', (req: Request, res: Response) => {
  res.json({
    message: '✅ API funcionando perfeitamente!',
    timestamp: new Date().toISOString(),
    endpoints: [
      'GET    /api/items           - Listar todos os produtos',
      'GET    /api/items/:id       - Buscar produto por ID',
      'POST   /api/items           - Criar novo produto',
      'PUT    /api/items/:id       - Atualizar produto',
      'DELETE /api/items/:id       - Remover produto',
      'GET    /api/stats           - Estatísticas',
      'GET    /api/health          - Saúde da API'
    ]
  });
});

// 📦 LISTAR TODOS OS PRODUTOS (GET /api/items)
router.get('/items', async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      where: { active: true },
      orderBy: { createdAt: 'desc' }
    });

    console.log(`📦 GET /api/items - ${products.length} produtos encontrados`);

    // Formata para o frontend Expo
    const formatted = products.map((product: any) => ({
      id: product.id,
      title: product.title,
      name: product.name || product.title,
      description: product.description,
      email: product.email,
      price: product.price,
      category: product.category,
      stock: product.stock,
      active: product.active,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    }));

    res.json(formatted);
  } catch (error) {
    console.error('❌ Erro ao buscar produtos:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// 🔍 BUSCAR PRODUTO POR ID (GET /api/items/:id)
router.get('/items/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const product = await prisma.product.findUnique({
      where: { id, active: true }
    });

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json({
      id: product.id,
      title: product.title,
      name: product.name || product.title,
      description: product.description,
      email: product.email,
      price: product.price,
      category: product.category,
      stock: product.stock,
      active: product.active,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    });
  } catch (error) {
    console.error('❌ Erro ao buscar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// ➕ CRIAR NOVO PRODUTO (POST /api/items)
router.post('/items', async (req: Request, res: Response) => {
  try {
    const { title, name, description, email, price, category, stock } = req.body;

    // Validações
    if (!title) {
      return res.status(400).json({ error: 'Título é obrigatório' });
    }

    console.log('➕ POST /api/items - Dados recebidos:', req.body);

    const product = await prisma.product.create({
      data: {
        title,
        name: name || title,
        description: description || '',
        email: email || '',
        price: price ? parseFloat(price) : 0,
        category: category || 'Geral',
        stock: stock ? parseInt(stock) : 0
      }
    });

    console.log(`✅ Produto criado - ID: ${product.id}`);

    res.status(201).json({
      id: product.id,
      title: product.title,
      name: product.name || product.title,
      description: product.description,
      email: product.email,
      price: product.price,
      category: product.category,
      stock: product.stock,
      active: product.active,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    });
  } catch (error) {
    console.error('❌ Erro ao criar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// 🔄 ATUALIZAR PRODUTO (PUT /api/items/:id)
router.put('/items/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { title, name, description, email, price, category, stock, active } = req.body;

    console.log(`🔄 PUT /api/items/${id} - Dados:`, req.body);

    // Verifica se produto existe
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        title: title || existing.title,
        name: name || title || existing.name,
        description: description !== undefined ? description : existing.description,
        email: email !== undefined ? email : existing.email,
        price: price !== undefined ? parseFloat(price) : existing.price,
        category: category || existing.category,
        stock: stock !== undefined ? parseInt(stock) : existing.stock,
        active: active !== undefined ? active : existing.active,
        updatedAt: new Date()
      }
    });

    console.log(`✅ Produto atualizado - ID: ${id}`);

    res.json({
      id: product.id,
      title: product.title,
      name: product.name || product.title,
      description: product.description,
      email: product.email,
      price: product.price,
      category: product.category,
      stock: product.stock,
      active: product.active,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    });
  } catch (error) {
    console.error('❌ Erro ao atualizar produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// 🗑️ REMOVER PRODUTO (DELETE /api/items/:id)
router.delete('/items/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    console.log(`🗑️ DELETE /api/items/${id}`);

    // Verifica se produto existe
    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Soft delete (marca como inativo)
    await prisma.product.update({
      where: { id },
      data: { active: false, updatedAt: new Date() }
    });

    console.log(`✅ Produto removido - ID: ${id}`);

    res.json({
      message: 'Produto removido com sucesso',
      id: id
    });
  } catch (error) {
    console.error('❌ Erro ao remover produto:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// 📊 ESTATÍSTICAS (GET /api/stats) - VERSÃO SIMPLIFICADA
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const totalProducts = await prisma.product.count({
      where: { active: true }
    });

    const products = await prisma.product.findMany({
      where: { active: true }
    });

    // Usando tipo any para simplificar
    let totalStock = 0;
    let totalValue = 0;
    
    for (const product of products) {
      const p = product as any;
      totalStock += p.stock;
      totalValue += (p.price || 0) * p.stock;
    }

    res.json({
      totalProducts,
      totalStock,
      totalValue: parseFloat(totalValue.toFixed(2))
    });
  } catch (error) {
    console.error('❌ Erro ao buscar estatísticas:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// ❤️ SAÚDE DA API (GET /api/health)
router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Produtos API',
    version: '1.0.0'
  });
});

export default router;