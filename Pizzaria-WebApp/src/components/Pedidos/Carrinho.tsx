import { NavLink } from "react-router";
import { OrderStyle as S } from "./style";
import type { ItemPedido } from "../../hooks/usePedidos";
import type { FormEvent } from "react";
import { useDialog } from "../../hooks/useDialog";
import { IconAviso, IconFechar, IconMais, IconMenos } from "../ui/Icons";
import { formatarPreco } from "../../share/format";

interface CarrinhoProps {
    isOpen: boolean;
    onClose: () => void;
    nomeCliente: string;
    setNomeCliente: (v: string) => void;
    itens: ItemPedido[];
    adicionarItem: (nome: string, preco: number) => void;
    removerItem: (nome: string) => void;
    totalCalculado: number;
    erros: Record<string, string>;
    enviando: boolean;
    estaLogado: boolean;
    handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export default function Carrinho({
    isOpen,
    onClose,
    nomeCliente,
    setNomeCliente,
    itens,
    adicionarItem,
    removerItem,
    totalCalculado,
    erros,
    enviando,
    estaLogado,
    handleSubmit,
}: CarrinhoProps) {
    const cartaoRef = useDialog<HTMLDivElement>(isOpen, onClose);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={S.backdrop} onClick={handleBackdropClick}>
            <div className={S.card} ref={cartaoRef} role="dialog" aria-modal="true" aria-labelledby="carrinho-titulo">
                <button className={S.closeBtn} onClick={onClose} aria-label="Fechar carrinho"><IconFechar /></button>

                <h2 id="carrinho-titulo" className={S.subtitle}>Resumo do pedido</h2>

                {!estaLogado && (
                    <div className={S.avisoLogin} role="status">
                        <IconAviso className="shrink-0" />
                        <span>
                            Você precisa estar logado para finalizar o pedido.{' '}
                            <NavLink to="/login" onClick={onClose} className={S.avisoLoginLink}>Fazer login</NavLink>
                        </span>
                    </div>
                )}

                <form className={S.form} onSubmit={handleSubmit}>

                    <div className={S.inputGroup}>
                        <label htmlFor="pedido-nome" className={S.inputLabel}>Nome</label>
                        <input
                            id="pedido-nome"
                            autoComplete="name"
                            aria-invalid={!!erros.nomeCliente}
                            aria-describedby={erros.nomeCliente ? "pedido-nome-erro" : undefined}
                            className={S.input}
                            type="text"
                            placeholder="Seu nome completo"
                            value={nomeCliente}
                            onChange={(e) => setNomeCliente(e.target.value)}
                        />
                        {erros.nomeCliente && <span id="pedido-nome-erro" role="alert" className={S.erroSpan}>{erros.nomeCliente}</span>}
                    </div>

                    <div className={S.inputGroup}>
                        <span className={S.inputLabel}>Itens selecionados</span>
                        {itens.length === 0 ? (
                            <p className={S.itemVazio}>Nenhum item selecionado ainda</p>
                        ) : (
                            <ul className="max-h-60 overflow-y-auto">
                                {itens.map((it) => (
                                    <li key={it.nome} className={S.itemLinha}>
                                        <span className="min-w-0 break-words pr-2">{it.nome}</span>
                                        <div className={S.itemActions}>
                                            <span className={S.itemPreco}>{formatarPreco(it.preco * it.quantidade)}</span>
                                            <div className={S.qtyControl}>
                                                <button type="button" onClick={() => removerItem(it.nome)} className={S.qtyBtn} aria-label={`Remover um ${it.nome}`}><IconMenos width={16} height={16} /></button>
                                                <span className={S.qtyNum} aria-live="polite">{it.quantidade}</span>
                                                <button type="button" onClick={() => adicionarItem(it.nome, it.preco)} className={S.qtyBtn} aria-label={`Adicionar mais um ${it.nome}`}><IconMais width={16} height={16} /></button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {erros.itens && <span role="alert" className={S.erroSpan}>{erros.itens}</span>}
                    </div>

                    <div className={S.inputGroup}>
                        <span className={S.inputLabel}>Total</span>
                        <p className={S.totalValor}>{formatarPreco(totalCalculado)}</p>
                    </div>

                    <button className={S.button} type="submit" disabled={enviando || !estaLogado}>
                        Ir para o pagamento
                    </button>

                    <button className={S.buttonCancelar} type="button" onClick={onClose}>
                        Cancelar
                    </button>

                </form>
            </div>
        </div>
    );
}
