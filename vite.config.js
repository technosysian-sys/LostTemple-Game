import {defineConfig} from 'vite';
export default defineConfig({base:'./',build:{target:'es2022',rollupOptions:{output:{manualChunks:{three:['three'],animation:['gsap']}}}},server:{host:'0.0.0.0',port:5173}});
