import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';

// Copy manifest.json to dist
const copyManifest = () => ({
  name: 'copy-manifest',
  buildStart() {
    const manifestPath = path.resolve('manifest.json');
    if (fs.existsSync(manifestPath)) {
      this.emitFile({
        type: 'asset',
        fileName: 'manifest.json',
        source: fs.readFileSync(manifestPath),
      });
    }
  },
});

// Copy icons if they exist
const copyIcons = () => ({
  name: 'copy-icons',
  buildStart() {
    const iconsDir = path.resolve('src/icons');
    if (fs.existsSync(iconsDir)) {
      const files = fs.readdirSync(iconsDir);
      for (const file of files) {
        const filePath = path.join(iconsDir, file);
        this.emitFile({
          type: 'asset',
          fileName: `icons/${file}`,
          source: fs.readFileSync(filePath),
        });
      }
    }
  },
});

// Copy popup HTML
const copyPopupHTML = () => ({
  name: 'copy-popup-html',
  buildStart() {
    const popupHtmlPath = path.resolve('src/popup/popup.html');
    if (fs.existsSync(popupHtmlPath)) {
      this.emitFile({
        type: 'asset',
        fileName: 'popup/popup.html',
        source: fs.readFileSync(popupHtmlPath),
      });
    }
  },
});

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        background: path.resolve(__dirname, 'src/background.ts'),
        content: path.resolve(__dirname, 'src/content.ts'),
        popup: path.resolve(__dirname, 'src/popup/popup.ts'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (ext === 'css') {
            return 'popup/[name][extname]';
          }
          return '[name][extname]';
        },
      },
    },
  },
  plugins: [copyManifest(), copyIcons(), copyPopupHTML()],
});
