import esbuild from 'esbuild-wasm';
import fs from 'fs';
import path from 'path';

async function build() {
  await esbuild.build({
    entryPoints: ['src/main.jsx'],
    bundle: true,
    outfile: 'public/bundle.js',
    format: 'iife',
    globalName: 'app',
    loader: { '.jsx': 'jsx', '.js': 'jsx', '.css': 'css', '.png': 'file' },
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    // We don't need native node modules
  }).catch(() => process.exit(1));
  console.log("Esbuild-wasm bundle complete!");
}

build();
