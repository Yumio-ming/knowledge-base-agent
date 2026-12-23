// 本地预览：临时 Postgres → 建表 → next dev。用法见 README“开始前准备”。
import { execFileSync, spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const CONTAINER = 'zhixu-preview';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values: options } = parseArgs({
  args: process.argv.slice(2).filter((arg) => arg !== '--'),
  options: { sample: { type: 'boolean', default: false }, port: { type: 'string', default: '3000' } },
});

const docker = (...args) =>
  execFileSync('docker', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const fail = (message) => {
  console.error(message);
  process.exit(1);
};

try {
  docker('info');
} catch {
  fail('没有连上 Docker，请先启动 Docker 再运行。');
}
if (docker('ps', '-aq', '--filter', `name=^/${CONTAINER}$`)) {
  fail(`已经有名为 ${CONTAINER} 的容器。如果是上次预览留下的，执行 docker stop ${CONTAINER} 后重试。`);
}

const password = randomBytes(16).toString('hex');
let web;
let isCleaned = false;
const cleanUp = () => {
  if (isCleaned) return;
  isCleaned = true;
  web?.kill();
  try {
    docker('stop', CONTAINER);
    console.log('\n已删除临时数据库。');
  } catch {
    console.error(`\n临时数据库没有清理成功，请执行 docker stop ${CONTAINER}`);
  }
};
const quit = (code) => {
  cleanUp();
  process.exit(code);
};
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => quit(0));

console.log('正在启动临时数据库…');
// --rm：停止即删除；端口由 Docker 随机分配，且只绑定本机
docker(
  'run',
  '-d',
  '--rm',
  '--name',
  CONTAINER,
  '-p',
  '127.0.0.1::5432',
  '-e',
  'POSTGRES_USER=zhixu',
  '-e',
  'POSTGRES_DB=zhixu',
  '-e',
  `POSTGRES_PASSWORD=${password}`,
  'postgres:17-alpine',
);

try {
  const isReady = () => {
    try {
      // 走 TCP 检查：初始化阶段的临时实例只开 socket，不会误判
      docker('exec', CONTAINER, 'pg_isready', '-h', '127.0.0.1', '-U', 'zhixu');
      return true;
    } catch {
      return false;
    }
  };
  for (let attempt = 0; !isReady(); attempt++) {
    if (attempt === 60) throw new Error('数据库一分钟内没有就绪');
    await sleep(1000);
  }

  const address = docker('port', CONTAINER, '5432/tcp').split('\n')[0];
  const env = {
    ...process.env,
    // 与 pnpm 的启动脚本一致：packages/ui 的样式要靠它找到 tailwindcss
    NODE_PATH: path.join(root, 'node_modules/.pnpm/node_modules'),
    DATABASE_URL: `postgres://zhixu:${password}@${address}/zhixu`,
    BETTER_AUTH_SECRET: randomBytes(32).toString('hex'),
    BETTER_AUTH_URL: `http://localhost:${options.port}`,
    ZHIXU_SAMPLE_DATA: options.sample ? '1' : '',
  };

  console.log('正在建表…');
  const database = path.join(root, 'packages/database');
  execFileSync(process.execPath, [path.join(database, 'node_modules/drizzle-kit/bin.js'), 'push'], {
    cwd: database,
    env,
    stdio: ['ignore', 'ignore', 'inherit'],
  });

  console.log(`打开 http://localhost:${options.port} 创建账户，按 Ctrl+C 结束。\n`);
  const app = path.join(root, 'apps/web');
  web = spawn(
    process.execPath,
    [path.join(app, 'node_modules/next/dist/bin/next'), 'dev', '-H', '127.0.0.1', '-p', options.port],
    { cwd: app, env, stdio: 'inherit' },
  );
  web.on('exit', (code) => quit(code ?? 0));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  quit(1);
}