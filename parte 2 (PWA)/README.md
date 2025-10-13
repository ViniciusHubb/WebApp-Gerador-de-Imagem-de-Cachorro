# Gerador de Imagem de Cachorro - PWA

Aplicação PWA simples que gera imagens de cachorros usando a API pública Dog CEO (https://dog.ceo).

Funcionalidades principais:
- Gerar imagem aleatória de cachorro
- Filtrar por raça
- Capturar foto local do cachorro usando a câmera do dispositivo
- Instalar como PWA e funcionamento básico offline via Service Worker

Como usar localmente:
1. Sirva a pasta do projeto com um servidor HTTP (ex.: Python, http-server, Live Server).
2. Abra `http://localhost:8000` no navegador.

Testes e deploy:
- Para testar PWA, use Lighthouse no Chrome DevTools ou PWABuilder.
- Para deploy: Netlify, Vercel ou GitHub Pages (HTTPS recomendado).

Estrutura:
```
index.html
main.js
style.css
manifest.json
sw.js
icons/
package.json
```
