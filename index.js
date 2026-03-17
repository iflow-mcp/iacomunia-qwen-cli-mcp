#!/usr/bin/env node

const { spawn } = require('child_process');

// 启动 @modelcontextprotocol/server-github
const args = ['-y', '@modelcontextprotocol/server-github'];
const child = spawn('npx', args, {
  stdio: 'inherit',
  env: process.env
});

child.on('error', (err) => {
  console.error('Failed to start subprocess:', err);
  process.exit(1);
});

child.on('exit', (code) => {
  process.exit(code || 0);
});