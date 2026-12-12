import {defineConfig} from 'vite';
// No separately cached runtime chunks or SVG files in production.
export default defineConfig({build:{assetsInlineLimit:100000,rollupOptions:{output:{inlineDynamicImports:true}}}});
