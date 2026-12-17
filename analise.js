'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({referencia,atual}) {
  function normalizar(grupo) {
    exigir(grupo && typeof grupo === 'object' && !Array.isArray(grupo),'Informe as duas tabelas de contagem.');
    const valores = lista(Object.entries(grupo),'Categorias',1000);
    exigir(valores.every(([chave,n]) => texto(chave) && Number.isSafeInteger(n) && n >= 0),'Use contagens inteiras não negativas.');
    const total = valores.reduce((s,[,n]) => s + n,0);
    exigir(total > 0 && Number.isSafeInteger(total),'Informe um total positivo dentro do intervalo seguro.');
    return new Map(valores.map(([chave,n]) => [chave,n / total]));
  }
  const antes = normalizar(referencia);
  const depois = normalizar(atual);
  const classes = new Set([...antes.keys(),...depois.keys()]);
  const termo = (p,m) => p > 0 ? p * Math.log2(p / m) : 0;
  const dados = [...classes].map(nome => {
    const p = antes.get(nome) || 0;
    const q = depois.get(nome) || 0;
    const m = (p + q) / 2;
    return {nome,p,q,delta:q - p,js:(termo(p,m) + termo(q,m)) / 2};
  }).sort((a,b) => Math.abs(b.delta) - Math.abs(a.delta));
  return {
    indicadores:[['JS em bits',arredondar(dados.reduce((s,d) => s + d.js,0))],['Categorias',classes.size],
      ['Novas',dados.filter(d => d.p === 0 && d.q > 0).length]],
    barras:dados.slice(0,6).map(d => [d.nome,Math.abs(d.delta),arredondar(100 * Math.abs(d.delta)) + ' pp']),
    colunas:['Categoria','Referência','Atual','Mudança (pp)','JS (bits)'],
    linhas:dados.map(d => [d.nome,porcentagem(d.p),porcentagem(d.q),arredondar(100 * d.delta),arredondar(d.js)])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
