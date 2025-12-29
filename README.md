# Luta 3D — Protótipo para GitHub

Este repositório é um protótipo de jogo de luta 3D (web) pronto para ser enviado ao GitHub. Ele inclui:
- Cena 3D com Three.js (personagens placeholder).
- HUD com loja de "Roupas / Armas / Kits".
- Botões de compra que abrem uma mensagem via WhatsApp para o número: +55 12 98859-0174.
- `404.html` para evitar erro 404 quando hospedado no GitHub Pages (redireciona para a raiz).

Como rodar localmente:
1. Clone este repositório.
2. Instale um servidor HTTP estático (opcional):
   - Com Python: `python -m http.server 8000` (no diretório do projeto)
   - Com http-server (Node): `npx http-server -c-1 .`
3. Abra `http://localhost:8000/` no navegador.

Como subir no GitHub:
1. Crie um novo repositório no GitHub e faça push dos arquivos.
2. Para habilitar GitHub Pages (se quiser hospedar o jogo):
   - Vá em Settings > Pages e escolha a branch `main` e a pasta `/ (root)`.
   - Aguarde 1–2 minutos. Em seguida seu jogo estará em `https://<seu-usuario>.github.io/<repo>/`.
   - O arquivo `404.html` redireciona automaticamente para a raiz para evitar 404 em rotas diretas.

Personalização — o que trocar:
- Substitua os placeholders em `assets/` por imagens e modelos reais (glTF/GLB).
- Para modelos 3D: use `THREE.GLTFLoader` (já incluído via CDN). Carregue em `js/main.js`.
- Para trocar o número do WhatsApp, altere a variável `phone` em `js/main.js`.
- Para integrar uma loja real (pagamento online), substitua o fluxo do botão para abrir seu provedor de pagamento. Por enquanto os botões abrem uma conversa no WhatsApp com mensagem pré-preenchida.

Observações legais e privacidade:
- O número mostrado foi fornecido pelo solicitante. Confirme que tem autorização para utilizá-lo.
- Se processar pagamentos, implemente medidas de segurança e política de privacidade adequadas.

Licença: MIT (arquivo LICENSE).

Se quiser, eu posso:
- Gerar modelos glTF/GLB de exemplo (simples) para substituir os placeholders.
- Adicionar integração com um provedor de pagamento (ex.: PagSeguro, MercadoPago) e fluxo de confirmação.
- Preparar assets (sprites, telas, ícones) e README em inglês.