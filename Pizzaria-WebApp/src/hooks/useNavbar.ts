import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function useNavbar() {
    const [menuAberto, setMenuAberto] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [nomeUsuario, setNomeUsuario] = useState<string | null>(null);
    const fecharMenu = () => setMenuAberto(false);
    const navegar = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token_usuario');
        if (token) {
            try {
                const payload = JSON.parse(decodeURIComponent(escape(atob(token.split('.')[1])))) as { nome?: string };
                const primeiroNome = payload.nome?.trim().split(' ')[0];
                if (primeiroNome) {
                    setNomeUsuario(primeiroNome);
                } else {
                    localStorage.removeItem('token_usuario');
                }
            } catch {
                // Token malformado: descarta e segue como visitante em vez de quebrar a página.
                localStorage.removeItem('token_usuario');
            }
        }
    }, []);

    function handleSair() {
        localStorage.removeItem('token_usuario');
        setNomeUsuario(null);
        navegar('/login');
    }

    return {
        menuAberto,
        setMenuAberto,
        loginOpen,
        setLoginOpen,
        nomeUsuario,
        setNomeUsuario,
        fecharMenu,
        handleSair,
    };
}
