import { DashboardStyle } from "./styles"
import useDashboard from "../../hooks/useDashboard";
import type { StatusPedido } from "../../hooks/useDashboardPedidos";

const LABEL_STATUS: Record<StatusPedido, string> = {
    "pendente": "Aguardando",
    "confirmado": "Confirmado",
    "em preparo": "Preparando",
    "saiu para entrega": "Saiu p/ entrega",
    "entregue": "Entregue",
}

export default function Dashboard() {

    const { numeroPedidos, faturamentoTotal, reservasAtivas, pedidos, carregando, nomePedido, setNomePedido } = useDashboard();
    const ultimosPedidos = [...pedidos].slice(-5).reverse();
    return (
        <>
            <div className={DashboardStyle.mainHeader}>
                <h1 className={DashboardStyle.mainTitle}>Dashboard</h1>
                <p className={DashboardStyle.mainSubtitle}>Bem-vindo de volta, admin</p>
            </div>

            <div className={DashboardStyle.cardsGrid}>
                <div className={DashboardStyle.metricCard}>
                    <p className={DashboardStyle.metricLabel}>Faturamento total</p>
                    <p className={DashboardStyle.metricValue}>R$ {faturamentoTotal.toFixed(2)}</p>
                    <p className={DashboardStyle.metricSub}>este mês</p>
                </div>
                <div className={DashboardStyle.metricCard}>
                    <p className={DashboardStyle.metricLabel}>Total de pedidos</p>
                    <p className={DashboardStyle.metricValue}>{numeroPedidos}</p>
                    <p className={DashboardStyle.metricSub}>hoje</p>
                </div>
                <div className={DashboardStyle.metricCard}>
                    <p className={DashboardStyle.metricLabel}>Reservas ativas</p>
                    <p className={DashboardStyle.metricValue}>{reservasAtivas}</p>
                    <p className={DashboardStyle.metricSub}>esta semana</p>
                </div>
            </div>

            <div className="flex items-center justify-between mb-3">
                <p className={DashboardStyle.sectionTitle}>Últimos pedidos</p>
                <input
                    type="text"
                    placeholder="Buscar por cliente..."
                    value={nomePedido}
                    onChange={(e) => setNomePedido(e.target.value)}
                    className="bg-forno-elevado border border-borda-brasa rounded-lg px-3 py-1.5 text-sm text-massa-suave placeholder:text-massa0 outline-none focus:border-brasa"
                />
            </div>
            <div className={DashboardStyle.tableWrapper}>
                <table className={DashboardStyle.table}>
                    <thead>
                        <tr>
                            <th className={DashboardStyle.tableTh}>Nº</th>
                            <th className={DashboardStyle.tableTh}>Cliente</th>
                            <th className={DashboardStyle.tableTh}>Itens</th>
                            <th className={DashboardStyle.tableTh}>Total</th>
                            <th className={DashboardStyle.tableTh}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {carregando && (
                            <tr>
                                <td className={DashboardStyle.tableTd} colSpan={5} style={{ textAlign: 'center', color: '#6b7280' }}>
                                    Carregando...
                                </td>
                            </tr>
                        )}
                        {!carregando && ultimosPedidos.length === 0 && (
                            <tr>
                                <td className={DashboardStyle.tableTd} colSpan={5} style={{ textAlign: 'center', color: '#6b7280' }}>
                                    Nenhum pedido ainda
                                </td>
                            </tr>
                        )}
                        {ultimosPedidos.map((pedido, index) => (
                            <tr key={pedido._id}>
                                <td className={DashboardStyle.tableTd}>
                                    #{String(index + 1).padStart(3, "0")}
                                </td>
                                <td className={DashboardStyle.tableTd}>{pedido.nomeCliente}</td>
                                <td className={DashboardStyle.tableTd}>{pedido.itens.join(", ")}</td>
                                <td className={DashboardStyle.tableTd}>
                                    R$ {pedido.total.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                                </td>
                                <td className={DashboardStyle.tableTd}>
                                    <span className={pedido.status === "entregue" ? DashboardStyle.badgeGreen : DashboardStyle.badgeAmber}>
                                        {LABEL_STATUS[pedido.status]}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
