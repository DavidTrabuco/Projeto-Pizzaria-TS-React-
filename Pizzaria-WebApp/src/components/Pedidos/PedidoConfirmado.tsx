import { NavLink } from "react-router";
import { OrderStyle, OrderConfirmationStyles as S } from "./style";
import { type PedidoConfirmado } from "../../hooks/usePedidos";
import { usePedidoStore } from "../../store/usePedidoStore";

interface PedidoConfirmadoProps {
    pedido: PedidoConfirmado;
}

export default function PedidoConfirmado({ pedido }: PedidoConfirmadoProps) {
    const { limparPedido } = usePedidoStore();

    return (
        <main id="conteudo" className={OrderStyle.section}>
            <div className={OrderStyle.card}>

                <h1 className={OrderStyle.title}>Pedido confirmado</h1>
                

                <div className={S.header}>
                                        <p className={S.mensagem}>Pagamento confirmado! Seu pedido está sendo preparado.</p>
                </div>

                <div className={S.lista}>
                    <div className={S.infoBox}>
                        <span className={S.infoLabel}>Nº do Pedido</span>
                        <p className={S.infoNumero}>#{pedido.id}</p>
                    </div>
                    <div className={S.infoBox}>
                        <span className={S.infoLabel}>Cliente</span>
                        <p className={S.infoTexto}>{pedido.nomeCliente}</p>
                    </div>
                    <div className={S.infoBox}>
                        <span className={S.infoLabel}>Itens</span>
                        {pedido.itens?.map((it, i) => (
                            <p key={i} className={S.infoItem}>• {it}</p>
                        ))}
                    </div>
                    <div className={S.infoBox}>
                        <span className={S.infoLabel}>Total</span>
                        <p className={S.infoTotal}>R$ {pedido.total?.toFixed(2)}</p>
                    </div>
                    <div className={S.infoBox}>
                        <span className={S.infoLabel}>Status</span>
                        <p className={S.infoStatus}>{pedido.status}</p>
                    </div>
                </div>

                <NavLink to="/order" onClick={limparPedido} className={S.buttonVoltar}>Fazer outro pedido</NavLink>
                <NavLink to="/" onClick={limparPedido} className={S.buttonVoltar}>Voltar para o início</NavLink>
            </div>
        </main>
    );
}
