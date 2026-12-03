/* 100% CONTEXTO DO DESAFIO:

Você foi contratado como desenvolvedor júnior pela agência web "TechSolutions". 
A empresa precisa automatizar o cálculo de propostas comerciais de novos sites. 
Seu trabalho é construir o motor de cálculo em JavaScript (arquivo orcamento.js) 
capaz de processar os custos de desenvolvimento, aplicar descontos, verificar 
elegibilidade de bônus e emitir o resumo final da proposta.

ATENÇÃO ÀS RESTRIÇÕES TÉCNICAS:
• Utilize apenas declarações com const e let (nunca use var).
• Utilize apenas funções tradicionais (function) e expressões com funções anônimas.
• NÃO utilize Arrow Functions (=>) nesta atividade.
• Todas as saídas devem ser exibidas de forma clara no Console.

-------------------------------------------------------------------------------- 
PARTE 1: DEFINIÇÃO DE DADOS DO PROJETO
--------------------------------------------------------------------------------
Crie as variáveis necessárias para armazenar as seguintes informações:
• Nome do cliente: "Padaria Central"
• Tipo de projeto: "E-COMMERCE" (as opções da empresa são: "LANDING_PAGE", "INSTITUCIONAL" ou "E-COMMERCE")
• Horas estimadas de desenvolvimento: 40 horas
• Valor da hora técnica do desenvolvedor: R$ 75.00
• Taxa de infraestrutura/servidor: R$ 150.00
• Cliente é parceiro recorrente: true (booleano)
• Prazo é urgente: false (booleano)
• Código promocional fornecido pelo cliente: "100" (em texto/string)

-------------------------------------------------------------------------------- */
const  nomeCliente = "Padaria Central";
let  tipoProjeto = {
    "LANDING_PAGE": "Landing Page",
    "INSTITUCIONAL": "Institucional",
    "E-COMMERCE": "E-Commerce"
};
const horasEstimadas = 40;
const valorHora = 75.00;
const taxaServidor = 150.00;
const eParceiro = true;
const prazoUrgente = false;
const codigoCupom = "100";

/* PARTE 2: FUNÇÃO TRADICIONAL DE CUSTO BRUTO COM PARÂMETRO PADRÃO
--------------------------------------------------------------------------------
Crie uma função padrão (utilizando a palavra-chave function) chamada:
calcularCustoBruto(horas, valorHora, taxaServidor)

Regras de negócio:
1. A taxa de servidor deve possuir o valor padrão de R$ 120.00 caso não seja informada.
2. A função deve calcular o custo da mão de obra (horas multiplicadas pelo valor da hora) 
   e somar à taxa de servidor.
3. A função DEVE retornar o valor bruto total calculado (utilize a cláusula return).

Teste da função:
Invoque a função passando as variáveis do projeto e guarde o resultado em uma constante chamada custoBruto.

-------------------------------------------------------------------------------- */

function calcularCustoBruto(horas, valorHora, taxaServidor = 120.00) {
    const custoMaoDeObra = horas * valorHora;
    return custoMaoDeObra + taxaServidor;
}
const custoBruto = calcularCustoBruto (40, 75.00, 150.00);

/* PARTE 3: CLASSIFICAÇÃO DO PORTE DO PROJETO (ESTRUTURA CONDICIONAL)
--------------------------------------------------------------------------------
Crie uma função padrão chamada:
classificarPorteProjeto(horas)

Regras de negócio:
• Se as horas forem até 20: retorna a classificação "PORTE PEQUENO".
• Se as horas forem de 21 a 50: retorna a classificação "PORTE MÉDIO".
• Se as horas forem superiores a 50: retorna a classificação "PORTE GRANDE".

Teste da função:
Guarde o porte retornado em uma constante chamada porteProjeto.

-------------------------------------------------------------------------------- */

function classificarPorteProjeto (horas) {
   if (horas <= 20) {
      return "PORTE PEQUENO";
   } else if ( horas <= 50) {
      return "PORTE MÉDIO";
   } else {
      return "PORTE GRANDE"
   }
}

const porteProjeto = classificarPorteProjeto (40);
/* PARTE 4: AVALIAÇÃO DE DESCONTO E CONDIÇÃO COMERCIAL
--------------------------------------------------------------------------------
Crie uma função padrão chamada:
calcularDesconto(valorBruto, eParceiro, codigoCupom)

Regras de negócio:
1. Validação do cupom promocional:
   • O código oficial registrado no sistema da agência é o número 100.
   • A validação do cupom deve ser estrita: o código digitado precisa ser exatamente 
     igual em VALOR e TIPO (utilize ===). Se for passado como string "100", o cupom 
     deve ser considerado inválido por divergência de tipo!
2. Definição do percentual de desconto:
   • Se o cliente for parceiro recorrente E o cupom for estritamente válido: recebe 15% de desconto (0.15).
   • Se apenas o cliente for parceiro recorrente: recebe 10% de desconto (0.10).
   • Caso contrário: recebe 0% de desconto.
3. A função deve calcular e retornar o valor total a ser descontado em reais.

Teste da função:
Guarde o desconto calculado em uma constante chamada valorDesconto.

-------------------------------------------------------------------------------- */

function calcularDesconto(custoBruto, eParceiro, codigoCupom) {
   if (codigoCupom === 100) {
      return "Cupom inválido por divergência de tipo!";
   } else if (codigoCupom === 100 && eParceiro === true) {
      return custoBruto * 0.15; 
   } else if (eParceiro === true) {
      return custoBruto * 0.10; }
      else {
         return custoBruto * 0;
   }
}
const valorDesconto = calcularDesconto (3150.00, true, "100"); 

/*PARTE 5: TAXA DE URGÊNCIA (OPERADOR TERNÁRIO OU IF SIMPLES)
--------------------------------------------------------------------------------
Crie uma função padrão chamada:
calcularTaxaUrgencia(valorBruto, prazoUrgente)

Regras de negócio:
• Se o prazo for urgente (prazoUrgente === true), deve ser adicionada uma taxa de 20% sobre o valor bruto.
• Caso o prazo seja normal, a taxa de urgência é zero.
• A função deve retornar o valor adicional em reais.

Teste da função:
Guarde a taxa em uma constante chamada adicionalUrgencia.

-------------------------------------------------------------------------------- */

function calcularTaxaUrgencia(custoBruto, prazoUrgente) {
   if (prazoUrgente === true) {
      let taxainclusa = custoBruto + (custoBruto * 0.20)
      return taxainclusa
   } else {
      return custoBruto * 0;
   }
}
const adicionalUrgencia = calcularTaxaUrgencia (3150.00, false);

/* PARTE 6: RESUMO DA PROPOSTA VIA FUNÇÃO ANÔNIMA (EXPRESSION)
--------------------------------------------------------------------------------
Armazene em uma constante chamada gerarRelatorioProposta uma FUNÇÃO ANÔNIMA.

Regras de negócio:
A função deve receber:
(cliente, tipo, porte, bruto, desconto, urgencia, valorFinal)

A função deve imprimir no console um relatório comercial organizado utilizando 
Template Literals (`...`), formatando os valores numéricos com duas casas decimais (.toFixed(2)).

Estrutura esperada do relatório:
==================================================
           PROPOSTA COMERCIAL • TECHSOLUTIONS
==================================================
Cliente: Padaria Central
Serviço: E-COMMERCE | Classificação: PORTE MÉDIO
--------------------------------------------------
Valor Bruto dos Serviços:    R$ 3150.00
Desconto Comercial Aplicado: R$ 315.00
Taxa Adicional de Urgência:  R$ 0.00
--------------------------------------------------
VALOR TOTAL DA PROPOSTA:     R$ 2835.00
==================================================

-------------------------------------------------------------------------------- */

const gerarRelatorioProposta = function (nomeCliente, tipoProjeto, porteProjeto, custoBruto, valorDesconto, adicionalUrgencia, valorFinal) {
   return `==================================================
           PROPOSTA COMERCIAL • TECHSOLUTIONS
==================================================
Cliente: ${nomeCliente}
Serviço: ${tipoProjeto} | Classificação: ${porteProjeto}
--------------------------------------------------
Valor Bruto dos Serviços:    R$ ${custoBruto.toFixed(2)}
Desconto Comercial Aplicado: R$ ${valorDesconto.toFixed(2)}
Taxa Adicional de Urgência:  R$ ${adicionalUrgencia.toFixed(2)}
--------------------------------------------------
VALOR TOTAL DA PROPOSTA:     R$ ${valorFinal.toFixed(2)}
==================================================`
}

/* PARTE 7: EXECUÇÃO PRINCIPAL
--------------------------------------------------------------------------------
No final do arquivo:
1. Calcule o valor final da proposta: (custoBruto - valorDesconto + adicionalUrgencia).
2. Execute a função gerarRelatorioProposta passando todos os dados processados.
*/

let valorFinal =  adicionalUrgencia + (custoBruto - valorDesconto);
const relatorioFinal = gerarRelatorioProposta ("Padaria Central", "E-COMMERCE", porteProjeto, custoBruto, valorDesconto, adicionalUrgencia, valorFinal);
console.log (relatorioFinal);