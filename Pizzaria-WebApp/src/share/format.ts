const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

/** Formata valor em reais: R$ 45,00 */
export const formatarPreco = (valor: number) => brl.format(valor);
