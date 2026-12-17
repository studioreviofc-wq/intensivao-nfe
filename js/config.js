/* ==========================================================
   CONFIGURAÇÃO CENTRAL — edite somente aqui
   ========================================================== */
window.LP_CONFIG = {
  // Data e hora de início do Intensivão (fuso America/Sao_Paulo, UTC-03:00).
  // Os dois contadores da página contam até este momento.
  inicioEvento: '2027-01-23T09:00:00-03:00',

  // Fim do Lote 0. Deixe null enquanto não houver data confirmada:
  // nesse caso nenhum contador de virada de lote é exibido.
  fimLoteAtual: null,

  // Preços exibidos na página (texto exatamente como deve aparecer).
  precos: {
    atual: 'R$ 47',        // Lote 0
    atualNumero: '47',     // número grande do ticket
    ancoragem: 'R$ 497',   // preço riscado
    proximoLote: null      // ex.: 'R$ 97' quando o valor do Lote 1 for revelado
  },

  // Link do checkout. Vazio = os botões levam para a seção #oferta.
  // PENDENTE: colar aqui o link real de pagamento.
  checkoutUrl: ''
};
