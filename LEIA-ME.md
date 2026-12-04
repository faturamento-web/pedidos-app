# App de Pedidos para Vendedores

## Arquivos
- `index.html`, `sw.js`, `manifest.webmanifest`, ícones: o app (enviar ao GitHub Pages, como antes).
- `config.js`: **onde entra o endereço do Google Apps Script** (passo 4 abaixo). Vazio = modo demonstração.
- `Code.gs`: código do Google Apps Script, que liga o app às pastas do Drive.
- `exemplo/ATUALIZACAO_adriano.txt`: arquivo de atualização de teste (usuário `adriano`, senha `1234`).

## Como funciona a conexão
O app **não guarda credencial do Google**. Ele fala com um Apps Script, que roda na conta Google da empresa e acessa as pastas. Cada pedido e cada download exige usuário e senha do vendedor: o script confere o hash da senha no arquivo `ATUALIZACAO_usuario.txt`. Após 10 tentativas erradas, o usuário fica bloqueado por 15 minutos.

## Configuração (uma vez, feita pelo TI)
1. Na conta Google da empresa, crie as 3 pastas no Drive: **Pedidos novos**, **Pedidos recebidos** e **Atualizações**. Abra cada uma e copie o ID, que é o trecho da barra de endereço depois de `/folders/`.
2. Acesse **script.google.com** com a **mesma conta**, crie um **Novo projeto**, apague o código existente, cole o conteúdo de `Code.gs` e preencha os 3 IDs no topo.
3. Clique em **Implantar > Nova implantação > App da Web**. Em "Executar como", escolha **Eu**; em "Quem pode acessar", escolha **Qualquer pessoa**. Clique em Implantar e autorize o acesso ao Drive (se aparecer o aviso de app não verificado, clique em Avançado e depois em Acessar). Copie o endereço que termina em `/exec`.
4. Abra `config.js`, cole o endereço entre as aspas de `URL` e envie o arquivo ao GitHub. Em `sw.js`, troque `pedidos-v2` por `pedidos-v3`, para os celulares baixarem a versão nova.
5. Abra o app e toque em **Testar conexão com o Drive**. Deve aparecer o nome das duas pastas.
6. Para testar o login, copie `exemplo/ATUALIZACAO_adriano.txt` para a pasta **Atualizações** e entre com `adriano` e a senha `1234`.

Ao mudar o `Code.gs` depois, use **Implantar > Gerenciar implantações**, edite e escolha "Nova versão". O endereço continua o mesmo.

## Regras
- Primeiro acesso de cada vendedor: precisa de internet, para baixar o arquivo dele. Depois funciona offline.
- A cada transmissão: o app envia os pedidos escolhidos e baixa o arquivo de atualização.
- Formato dos arquivos: veja a especificação técnica.
