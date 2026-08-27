import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { lerResposta } from '../utils/api';

export default function useAdminLogin() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);
    const navegar = useNavigate();

    function validar(email: string, senha: string): string | null {
        if (!email) return 'O email é obrigatório.';
        if (!email.includes('@') || !email.includes('.')) return 'Digite um email válido.';
        if (!senha) return 'A senha é obrigatória.';
        if (senha.length < 6) return 'A senha precisa ter no mínimo 6 caracteres.';
        return null;
    }

    function handleSair() {
        localStorage.removeItem('token_admin');
        navegar('/admin/login');
    }

    useEffect(() => {
        const token = localStorage.getItem('token_admin');
        if (!token) {
            navegar('/admin/login');
        }
    }, []);

    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const erroValidacao = validar(email, senha);
        if (erroValidacao) {
            setErro(erroValidacao);
            return;
        }

        setErro('');
        setCarregando(true);

        try {
            const resposta = await fetch(`${import.meta.env.VITE_API_URL}/admin/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            });

            if (resposta.status >= 500) { navegar('/erro-500'); return; }

            const resultado = await lerResposta<{ token?: string }>(resposta);

            if (!resultado.ok) {
                setErro(resultado.mensagem || 'Email ou senha incorretos.');
                return;
            }

            if (resultado.dados.token) {
                localStorage.setItem('token_admin', resultado.dados.token);
                navegar('/admin');
            } else {
                setErro('Email ou senha incorretos.');
            }
        } catch {
            navegar('/erro-500');
        } finally {
            setCarregando(false);
        }
    }

    return { email, setEmail, senha, setSenha, erro, carregando, handleLogin, handleSair };
}
