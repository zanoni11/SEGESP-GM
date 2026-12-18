# Escala do mês em planilha (Excel e Google Planilhas)

**Documentos → Edital → Planilha (Excel / Google Planilhas).** Baixa `Escala_de_Servico_<MÊS>_<ANO>.xlsx` com as mesmas seções do PDF: cabeçalho, serviço operacional (cartões das equipes com supervisor e Central), Almoxarifado, PPC, ROMU, GTAM, Defesa Civil, Vigias, Expediente, transferências de equipe (em vermelho), férias, horas extras, turmas de instrução, calendário de equipes e assinatura com local e data.

## Como abrir no Google Planilhas
1. Baixe o arquivo no app.
2. No Google Planilhas: **Arquivo → Importar → Enviar** (ou envie o `.xlsx` ao Drive e abra com o Planilhas Google).
3. Escolha **Substituir planilha** ou **Criar nova planilha**.

## O que é mantido
Cores, mesclagens, bordas, larguras de coluna, alturas de linha, negrito, alinhamentos e a quebra de linha dentro das células. O arquivo usa uma grade de 14 colunas (cartões lado a lado, calendário com 2 colunas por dia).

## O que não vem
- **Brasões**: planilha gerada pelo navegador não leva imagens. O cabeçalho deixa o espaço livre nos dois lados; no Planilhas use **Inserir → Imagem**.
- O destaque de cor das transferências vale para a célula inteira (não só para a nota entre parênteses).

Teste: `node tests/e2e.planilha.js` (precisa de `npm i --no-save xlsx-js-style@1.2.0`; sem ela o teste é pulado).
