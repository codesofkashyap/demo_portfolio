import { spawn } from 'node:child_process';
import path from 'node:path';

const command = process.argv[2] ?? 'dev';
const extraArgs = process.argv.slice(3);
const nextBin = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
const wasmDir = path.join(process.cwd(), 'node_modules', '@next', 'swc-wasm-nodejs');
const compilerArgs = command === 'dev' || command === 'build' ? ['--webpack'] : [];

const child = spawn(process.execPath, [nextBin, command, ...compilerArgs, ...extraArgs], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_TEST_WASM_DIR: process.env.NEXT_TEST_WASM_DIR ?? wasmDir
  }
});

child.on('exit', (code) => {
  process.exit(code ?? 1);
});
