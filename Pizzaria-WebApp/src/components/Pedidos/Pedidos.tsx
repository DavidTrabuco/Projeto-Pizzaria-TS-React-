import { useState } from "react";
import { NavLink } from "react-router";
import { OrderStyle as S } from "./style";
import { usePedidos } from "../../hooks/usePedidos";
import PedidoConfirmado from "./PedidoConfirmado";
import Pagamentos from "./Pagamentos";
import Carrinho from "./Carrinho";
import { IconCarrinho, IconVoltar } from "../ui/Icons";
import { formatarPreco } from "../../share/format";

export default function Pedidos() {
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);
    const estaLogado = !!localStorage.getItem('token_usuario');

    const {
        nomeCliente, setNomeCliente,
        itens, adicionarItem, removerItem,
        totalCalculado,
        erros, enviando, handleSubmit,
        pedidoPendente, handlePagamento, cancelarPagamento,
        pedidoConfirmado,categoriaFiltro,setCategoriaFiltro, pratosFiltrados
    } = usePedidos();

    if (pedidoConfirmado) {
        return <PedidoConfirmado pedido={pedidoConfirmado} />;
    }

    if (pedidoPendente) {
        return (
            <Pagamentos
                pedido={pedidoPendente}
                onConfirmar={handlePagamento}
                onCancelar={cancelarPagamento}
                enviando={enviando}
            />
        );
    }

    return (
        <main id="conteudo" className={S.section}>
            <div className={S.pageWrapper}>

                <h1 className={S.title}>Fazer pedido</h1>

                <div className={S.sectionRow}>
                    <NavLink to="/menu" className={S.buttonVoltarSmall}><IconVoltar width={16} height={16} /> Voltar</NavLink>
                    <p className={S.sectionLabel}>Toque para adicionar</p>
                    <div className={S.cartBtnWrapper}>
                        <button
                            onClick={() => setCarrinhoAberto(true)}
                            aria-label={`Abrir carrinho, ${itens.reduce((acc, i) => acc + i.quantidade, 0)} itens`}
                            className={S.cartBtnGrid}
                        >
                            <IconCarrinho width={22} height={22} />
                        </button>
                        {itens.length > 0 && (
                            <span className={S.cartBadge} aria-hidden="true">{itens.reduce((acc, i) => acc + i.quantidade, 0)}</span>
                        )}
                    </div>
                </div>
                <div className={S.buttonGrid} role="group" aria-label="Filtrar por categoria">
                    {["Todos", "Pizza", "Sobremesa", "Bebidas"].map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            aria-pressed={categoriaFiltro === cat}
                            onClick={() => setCategoriaFiltro(cat)}
                            className={categoriaFiltro === cat ? S.buttonOutlineActive : S.buttonOutline}
                        >
                            {cat}
                        </button>
                    ))}
                </div>


                <div className={S.menuGrid}>
                    {pratosFiltrados.length === 0 && <p className={S.itemVazio}>Nenhum item nesta categoria.</p>}
                    {pratosFiltrados.map((prato) => (
                        <button
                            key={prato.id}
                            type="button"
                            onClick={() => adicionarItem(prato.cardName, prato.preco)}
                            className={S.menuCard}
                        >
                            <img src={prato.img} alt="" loading="lazy" width={300} height={200} className="w-full h-28 object-cover" />
                            <div className={S.menuCardBody}>
                                <p className={S.menuCardName} title={prato.cardName}>{prato.cardName}</p>
                                <p className={S.menuCardPrice}>{formatarPreco(prato.preco)}</p>
                            </div>
                        </button>
                    ))}
                </div>


            </div>



            <Carrinho
                isOpen={carrinhoAberto}
                onClose={() => setCarrinhoAberto(false)}
                nomeCliente={nomeCliente}
                setNomeCliente={setNomeCliente}
                itens={itens}
                adicionarItem={adicionarItem}
                removerItem={removerItem}
                totalCalculado={totalCalculado}
                erros={erros}
                enviando={enviando}
                estaLogado={estaLogado}
                handleSubmit={handleSubmit}
            />
        </main>
    );
}
