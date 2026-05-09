# 🚀 Barbosas Simple Server

Servidor Node.js minimalista para testar as 3 bibliotecas nativas (.so) do Barbosas Mobile.

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor
npm start

# Ou modo desenvolvimento (com auto-reload)
npm run dev
```

## 🧪 Testes

```bash
# Em outro terminal, execute:
node test-client.js
```

## 📚 Endpoints

### libmain (Carregador Unity)

```bash
# Health check
GET /api/libmain/health

# Carregar libunity.so
POST /api/libmain/load
{
  "path": "/data/app/com.barbosasmobile/lib/arm64-v8a",
  "architecture": "arm64-v8a"
}

# Verificar integridade
POST /api/libmain/verify-integrity
{
  "filePath": "/data/app/com.barbosasmobile/lib/arm64-v8a/libunity.so",
  "expectedHash": "abc123def456"
}
```

### libtss (Anti-cheat)

```bash
# Health check
GET /api/libtss/health

# Inicializar
POST /api/libtss/init
{
  "gameId": 100067,
  "appVersion": "1.0.0",
  "sdkVersion": "1.0.0",
  "clientVersion": "2018120316",
  "platform": "android"
}

# Verificar rootkit
POST /api/libtss/check-rootkit
{
  "deviceInfo": {
    "model": "SM-A145M",
    "osVersion": "15",
    "hasRootAccess": false
  }
}

# Enviar dados anti-cheat
POST /api/libtss/send-data
{
  "data": "base64_encoded_data",
  "size": 1024
}
```

### libtpshell (Proteção APK)

```bash
# Health check
GET /api/libtpshell/health

# Inicializar
POST /api/libtpshell/init
{
  "gameId": 100067,
  "appVersion": "1.0.0",
  "packageName": "com.barbosasmobile",
  "encType": 1,
  "encBlockSize": 16
}

# Validar APK
POST /api/libtpshell/validate-apk
{
  "apkPath": "/data/app/com.barbosasmobile/base.apk",
  "apkHash": "sha256_hash",
  "apkSize": 1024000
}

# Criptografar dados
POST /api/libtpshell/encrypt
{
  "data": "dados_para_criptografar",
  "key": "chave_secreta"
}

# Descriptografar dados
POST /api/libtpshell/decrypt
{
  "encrypted": "dados_criptografados",
  "key": "chave_secreta"
}

# Relatar crash
POST /api/libtpshell/report-crash
{
  "crashType": "NullPointerException",
  "stackTrace": "java.lang.NullPointerException at MainActivity.onCreate",
  "deviceInfo": { "model": "SM-A145M" },
  "userId": "user_123"
}

# Registrar métrica
POST /api/libtpshell/record-metric
{
  "processId": 12345,
  "memoryUsage": 256,
  "cpuUsage": 45,
  "threadCount": 8
}
```

### Dashboard

```bash
# Estatísticas gerais
GET /api/dashboard/stats

# Listar crashes
GET /api/dashboard/crashes

# Listar métricas
GET /api/dashboard/metrics
```

### Health Check

```bash
GET /health
```

## 📋 Estrutura

```
barbosas_simple_server/
├── server.js           # Servidor Express
├── test-client.js      # Cliente de teste
├── package.json        # Dependências
└── README.md           # Este arquivo
```

## 🔧 Exemplos com curl

```bash
# Health check
curl http://localhost:3000/health

# Inicializar libtss
curl -X POST http://localhost:3000/api/libtss/init \
  -H "Content-Type: application/json" \
  -d '{
    "gameId": 100067,
    "appVersion": "1.0.0"
  }'

# Verificar rootkit
curl -X POST http://localhost:3000/api/libtss/check-rootkit \
  -H "Content-Type: application/json" \
  -d '{
    "deviceInfo": {
      "model": "SM-A145M",
      "osVersion": "15"
    }
  }'

# Validar APK
curl -X POST http://localhost:3000/api/libtpshell/validate-apk \
  -H "Content-Type: application/json" \
  -d '{
    "apkPath": "/data/app/com.barbosasmobile/base.apk",
    "apkHash": "abc123",
    "apkSize": 1024000
  }'
```

## 🎯 Próximos Passos

1. **Integrar com banco de dados**: Adicione MongoDB ou PostgreSQL
2. **Autenticação**: Implemente JWT ou OAuth
3. **Logging**: Adicione Winston ou Bunyan
4. **Testes**: Crie testes com Jest ou Mocha
5. **Documentação**: Gere docs com Swagger

## 📝 Notas

- Servidor roda em `http://localhost:3000`
- Dados são armazenados em memória (não persiste)
- Perfeito para desenvolvimento e testes
- Pronto para expandir com mais funcionalidades

## ✅ Status

- [x] 3 bibliotecas com endpoints básicos
- [x] Dashboard simples
- [x] Cliente de teste
- [x] Health check
- [ ] Banco de dados
- [ ] Autenticação
- [ ] Logging persistente

---

**Versão**: 1.0.0  
**Status**: ✅ Pronto para começar
