import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import type { Pedido } from "./useDashboardPedidos";
import type { Reserva } from "./useDashboardReservas";

export default function useDashboard() {
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [reservas, setReservas] = useState<Reserva[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [nomePedido, setNomePedido] = useState("");
    const navegar = useNavigate();

    async function listarPedidos() {
        try {
            const token = localStorage.getItem("token_admin");
            const resposta = await fetch(`${import.meta.env.VITE_API_URL}/pedidos`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (resposta.status >= 500) { navegar('/erro-500'); return; }
            if (resposta.status === 404 || resposta.status === 400) { navegar('/erro-400'); return; }
            const dados = await resposta.json();
            setPedidos(Array.isArray(dados) ? dados : []);
        } catch {
            navegar('/erro-500');
        }
    }

    async function listarReservas() {
        try {
            const token = localStorage.getItem("token_admin");
            const resposta = await fetch(`${import.meta.env.VITE_API_URL}/reservas`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (resposta.status >= 500) { navegar('/erro-500'); return; }
            if (resposta.status === 404 || resposta.status === 400) { navegar('/erro-400'); return; }
            const dados = await resposta.json();
            setReservas(Array.isArray(dados) ? dados : []);
        } catch {
            navegar('/erro-500');
        }
    }

    async function listarTodosDados() {
        setCarregando(true);
        await Promise.all([listarPedidos(), listarReservas()]);
        setCarregando(false);
    }

    useEffect(() => {
        listarTodosDados();
    }, []);

    const numeroPedidos = pedidos.length;
    const faturamentoTotal = pedidos
        .filter((p) => p.status === "entregue")
        .reduce((acc, p) => acc + p.total, 0);
    const reservasAtivas = reservas.filter((r) => r.status !== "cancelada").length;

    const pedidosFiltrados = nomePedido.trim()
        ? pedidos.filter((p) => p.nomeCliente.toLowerCase().includes(nomePedido.trim().toLowerCase()))
        : pedidos;

    return {
        pedidos: pedidosFiltrados,
        reservas,
        carregando,
        numeroPedidos,
        faturamentoTotal,
        reservasAtivas,
        listarTodosDados,
        nomePedido,
        setNomePedido,
    };
}
