# App de Pedidos para Vendedores (protótipo instalável)

Arquivos deste pacote: `index.html` (o app), `manifest.webmanifest` e `sw.js` (fazem o app instalar e abrir sem internet), `icon-192.png` e `icon-512.png` (ícones provisórios).

## Colocar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo `pedidos-app`).
2. Envie **todos os arquivos** deste pacote para a raiz do repositório (botão "Add file" > "Upload files").
3. Vá em **Settings > Pages**. Em "Build and deployment", escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Aguarde 1 a 2 minutos. O endereço será `https://SEU-USUARIO.github.io/pedidos-app/`.

**Atenção:** no plano gratuito, o GitHub Pages exige repositório **público**. Este protótipo só tem dados de exemplo, então não há problema. Na versão real, a credencial do Google Drive ficará dentro do app, e **nunca deve ficar em repositório público**.

## Instalar no celular

- **Android (Chrome):** abra o endereço, toque no menu (três pontos) e em "Instalar app" ou "Adicionar à tela inicial".
- **iPhone (Safari):** abra o endereço, toque em Compartilhar e em "Adicionar à Tela de Início".
- Abra o app **uma vez com internet**. Depois disso ele abre e funciona sem internet.

## Gerar o APK (Android)

Com o endereço no ar, use o site gratuito **pwabuilder.com**: informe o endereço, escolha Android e baixe o pacote. O APK gerado pode ser enviado aos vendedores.

## Atualizar o app

Ao trocar o `index.html`, altere também o número da versão em `sw.js` (`pedidos-v1` para `pedidos-v2`), para os celulares baixarem a versão nova.

## Teste

Usuário `adriano` ou `mariana`, senha `1234`. Os dados são de exemplo, e o envio para a empresa é simulado.
