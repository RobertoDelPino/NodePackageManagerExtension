const esbuild = require('esbuild');
const path = require('path');

const isProduction = process.argv.includes('--production');

esbuild.build({
  entryPoints: [path.join(__dirname, 'index.tsx')],
  bundle: true,
  outfile: path.join(__dirname, 'dist', 'bundle.js'),
  minify: isProduction,
  sourcemap: true,
  platform: 'browser',
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': isProduction ? '"production"' : '"development"' }
}).catch(() => process.exit(1));
