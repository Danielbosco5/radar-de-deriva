# Radar de Deriva

Detecte mudanças na distribuição de categorias entre uma base de referência e um lote recente.

[**Abrir demonstração**](https://danielbosco5.github.io/radar-de-deriva/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Preencha as contagens por categoria em referencia e atual. Categorias ausentes recebem contagem zero. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
JS em bits | 0.03672
Categorias | 5
Novas | 1

## Como funciona

Cada conjunto de contagens é normalizado pelo próprio total. Para cada categoria, calcula-se a média das duas contribuições de Kullback–Leibler em relação à distribuição média, usando logaritmo de base 2. Uma mudança de distribuição pode motivar uma análise do contexto ou do desempenho do modelo.

A divergência de Jensen–Shannon varia de 0 a 1 bit. O sinal da variação na tabela indica ganho ou perda de participação.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
