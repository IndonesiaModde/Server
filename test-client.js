/**
 * Cliente de Teste - Barbosas Simple Server
 * Execute: node test-client.js
 */

const BASE_URL = 'http://localhost:3000';

// Cores para console
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

function log(color, title, message) {
  console.log(`${color}[${title}]${colors.reset} ${message}`);
}

async function request(method, endpoint, body = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const data = await response.json();

    return { status: response.status, data };
  } catch (error) {
    log(colors.red, 'ERRO', error.message);
    return null;
  }
}

async function runTests() {
  console.log(`\n${colors.cyan}╔════════════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║  🧪 Testes - Barbosas Simple Server                        ║${colors.reset}`);
  console.log(`${colors.cyan}╚════════════════════════════════════════════════════════════╝${colors.reset}\n`);

  // ========================================================================
  // HEALTH CHECK
  // ========================================================================

  log(colors.blue, 'TESTE', 'Verificando saúde do servidor...');
  let result = await request('GET', '/health');
  if (result) {
    log(colors.green, 'OK', `Servidor rodando: ${result.data.server}`);
  }

  // ========================================================================
  // LIBMAIN TESTS
  // ========================================================================

  console.log(`\n${colors.yellow}📚 LIBMAIN (Carregador Unity)${colors.reset}`);

  log(colors.blue, 'TESTE', 'Health check libmain...');
  result = await request('GET', '/api/libmain/health');
  if (result) {
    log(colors.green, 'OK', `Lib: ${result.data.library} v${result.data.version}`);
  }

  log(colors.blue, 'TESTE', 'Carregando libunity.so...');
  result = await request('POST', '/api/libmain/load', {
    path: '/data/app/com.barbosasmobile/lib/arm64-v8a',
    architecture: 'arm64-v8a'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Carregamento: ${result.data.loadTime.toFixed(2)}ms`);
  }

  log(colors.blue, 'TESTE', 'Verificando integridade...');
  result = await request('POST', '/api/libmain/verify-integrity', {
    filePath: '/data/app/com.barbosasmobile/lib/arm64-v8a/libunity.so',
    expectedHash: 'abc123def456'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Arquivo íntegro: ${result.data.isValid}`);
  }

  // ========================================================================
  // LIBTSS TESTS
  // ========================================================================

  console.log(`\n${colors.yellow}🛡️  LIBTSS (Anti-cheat)${colors.reset}`);

  log(colors.blue, 'TESTE', 'Health check libtss...');
  result = await request('GET', '/api/libtss/health');
  if (result) {
    log(colors.green, 'OK', `Lib: ${result.data.library} v${result.data.version}`);
  }

  log(colors.blue, 'TESTE', 'Inicializando TssSdk...');
  result = await request('POST', '/api/libtss/init', {
    gameId: 100067,
    appVersion: '1.0.0',
    sdkVersion: '1.0.0',
    clientVersion: '2018120316',
    platform: 'android'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `TssSdk inicializado para gameId: ${result.data.gameId}`);
  }

  log(colors.blue, 'TESTE', 'Verificando rootkit...');
  result = await request('POST', '/api/libtss/check-rootkit', {
    deviceInfo: {
      model: 'SM-A145M',
      osVersion: '15',
      hasRootAccess: false
    }
  });
  if (result && result.data.success) {
    const status = result.data.isRootkitRunning ? '⚠️  DETECTADO' : '✅ Limpo';
    log(colors.green, 'OK', `Rootkit: ${status}`);
  }

  log(colors.blue, 'TESTE', 'Enviando dados anti-cheat...');
  result = await request('POST', '/api/libtss/send-data', {
    data: Buffer.from('anti_cheat_data_example').toString('base64'),
    size: 24
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Dados processados: ${result.data.dataSize} bytes`);
  }

  // ========================================================================
  // LIBTPSHELL TESTS
  // ========================================================================

  console.log(`\n${colors.yellow}🔐 LIBTPSHELL (Proteção APK)${colors.reset}`);

  log(colors.blue, 'TESTE', 'Health check libtpshell...');
  result = await request('GET', '/api/libtpshell/health');
  if (result) {
    log(colors.green, 'OK', `Lib: ${result.data.library} v${result.data.version}`);
  }

  log(colors.blue, 'TESTE', 'Inicializando TPShell...');
  result = await request('POST', '/api/libtpshell/init', {
    gameId: 100067,
    appVersion: '1.0.0',
    packageName: 'com.barbosasmobile',
    encType: 1,
    encBlockSize: 16
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `TPShell inicializado: ${result.data.packageName}`);
  }

  log(colors.blue, 'TESTE', 'Validando APK...');
  result = await request('POST', '/api/libtpshell/validate-apk', {
    apkPath: '/data/app/com.barbosasmobile/base.apk',
    apkHash: 'sha256_hash_example',
    apkSize: 1024000
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `APK status: ${result.data.message}`);
  }

  log(colors.blue, 'TESTE', 'Criptografando dados...');
  result = await request('POST', '/api/libtpshell/encrypt', {
    data: 'dados_sensíveis_para_criptografar',
    key: 'chave_secreta_256bits'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Dados criptografados com ${result.data.encType}`);
  }

  log(colors.blue, 'TESTE', 'Descriptografando dados...');
  result = await request('POST', '/api/libtpshell/decrypt', {
    encrypted: 'ZGFkb3Nfc2Vuc8OtdmVpc19wYXJhX2NyaXB0b2dyYWZhcg==',
    key: 'chave_secreta_256bits'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Dados descriptografados: ${result.data.decrypted}`);
  }

  log(colors.blue, 'TESTE', 'Reportando crash...');
  result = await request('POST', '/api/libtpshell/report-crash', {
    crashType: 'NullPointerException',
    stackTrace: 'java.lang.NullPointerException at MainActivity.onCreate',
    deviceInfo: { model: 'SM-A145M', osVersion: '15' },
    userId: 'user_123'
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', `Crash reportado: ${result.data.reportId}`);
  }

  log(colors.blue, 'TESTE', 'Registrando métrica de runtime...');
  result = await request('POST', '/api/libtpshell/record-metric', {
    processId: 12345,
    memoryUsage: 256,
    cpuUsage: 45,
    threadCount: 8
  });
  if (result && result.data.success) {
    log(colors.green, 'OK', 'Métrica registrada');
  }

  // ========================================================================
  // DASHBOARD TESTS
  // ========================================================================

  console.log(`\n${colors.yellow}📊 DASHBOARD${colors.reset}`);

  log(colors.blue, 'TESTE', 'Obtendo estatísticas...');
  result = await request('GET', '/api/dashboard/stats');
  if (result && result.data) {
    log(colors.green, 'OK', `Crashes: ${result.data.crashes}, Métricas: ${result.data.metrics}`);
  }

  log(colors.blue, 'TESTE', 'Listando crashes...');
  result = await request('GET', '/api/dashboard/crashes');
  if (result && result.data) {
    log(colors.green, 'OK', `Total de crashes: ${result.data.total}`);
  }

  log(colors.blue, 'TESTE', 'Listando métricas...');
  result = await request('GET', '/api/dashboard/metrics');
  if (result && result.data) {
    log(colors.green, 'OK', `Total de métricas: ${result.data.total}`);
  }

  // ========================================================================
  // RESUMO
  // ========================================================================

  console.log(`\n${colors.cyan}╔════════════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║  ✅ Testes Concluídos!                                    ║${colors.reset}`);
  console.log(`${colors.cyan}╚════════════════════════════════════════════════════════════╝${colors.reset}\n`);
}

// Aguardar servidor estar pronto
setTimeout(runTests, 1000);
