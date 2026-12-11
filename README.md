# Sandfall — Puzzle de Areia

Puzzle mobile de areia colorida feito em HTML, CSS e JavaScript, sem dependências externas. Puxe as peças, deixe a areia preencher os potes e limpe o tabuleiro antes do tempo acabar.

## Testar online

A versão publicada fica disponível em **https://ckiio.github.io/sand-pits/**.

## Testar localmente

Como o jogo usa service worker para funcionar offline, abra-o por um servidor HTTP (não diretamente com `file://`):

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`. Para instalar como aplicativo, use **Adicionar à tela inicial** no celular ou a opção **Instalar aplicativo** no navegador compatível.

## Recursos

- Fases, capítulos e modo torneio
- Boosters, moedas, loja e Sand Pass simulados localmente
- Ranking fictício e progresso salvo no próprio aparelho
- Áudio gerado pelo navegador, sem arquivos ou serviços externos
- PWA instalável e cache offline
