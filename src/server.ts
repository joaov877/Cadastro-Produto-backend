import express from 'express';
import cors from 'cors';
import router from './routes';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// 🔧 Middleware
app.use(cors({
  origin: ['http://localhost:8081', 'http://localhost:3000', 'exp://192.168.1.2:8081'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 📝 Logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// 🚀 Rotas da API
app.use('/api', router);

// 🏠 Rota raiz
app.get('/', (req, res) => {
  res.json({
    message: '🚀 API Cadastro de Produtos',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    documentation: {
      endpoints: {
        products: '/api/items',
        test: '/api/test',
        stats: '/api/stats',
        health: '/api/health'
      },
      frontend: 'http://localhost:8081'
    }
  });
});

// 🛡️ Middleware de erro
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('💥 ERRO:', err);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Contate o administrador'
  });
});

// ❓ Rota não encontrada
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.originalUrl,
    availableRoutes: ['/api/items', '/api/test', '/api/stats', '/api/health']
  });
});

// ▶️ Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 BACKEND INICIADO COM SUCESSO!');
  console.log('='.repeat(60));
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🔗 API: http://localhost:${PORT}/api/items`);
  console.log(`🧪 Teste: http://localhost:${PORT}/api/test`);
  console.log(`💾 Banco: SQLite (prisma/dev.db)`);
  console.log(`\n🖥️  Frontend Expo: http://localhost:8081`);
  console.log(`📱 Mobile: exp://192.168.1.2:8081`);
  console.log('='.repeat(60) + '\n');
  
  console.log('🎯 Endpoints disponíveis:');
  console.log('  GET    /              - Documentação');
  console.log('  GET    /api/items     - Listar produtos');
  console.log('  POST   /api/items     - Criar produto');
  console.log('  PUT    /api/items/:id - Atualizar produto');
  console.log('  DELETE /api/items/:id - Remover produto');
  console.log('  GET    /api/test      - Testar API');
  console.log('  GET    /api/stats     - Estatísticas');
  console.log('  GET    /api/health    - Saúde da API\n');
});