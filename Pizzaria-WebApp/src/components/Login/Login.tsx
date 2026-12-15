import { NavLink } from "react-router";
import { LoginStyle } from "./styles";
import useUsuarioLogin from "../../hooks/useLogin";
import { useDialog } from "../../hooks/useDialog";
import { IconFechar, IconOlho, IconOlhoFechado } from "../ui/Icons";

interface LoginProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Login({ isOpen, onClose }: LoginProps) {
    const { email, setEmail, senha, setSenha, erro, carregando, handleLogin, mostrarSenha, setMostrarSenha } = useUsuarioLogin();

    const cartaoRef = useDialog<HTMLDivElement>(isOpen, onClose);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={LoginStyle.backdrop} onClick={handleBackdropClick}>
            <div className={LoginStyle.card} ref={cartaoRef} role="dialog" aria-modal="true" aria-labelledby="login-titulo">

                <button className={LoginStyle.closeBtn} onClick={onClose} aria-label="Fechar"><IconFechar /></button>

                <h2 id="login-titulo" className={LoginStyle.title}>Entrar</h2>
                <p className={LoginStyle.subtitle}>Acesse sua conta para pedir e gerenciar suas reservas.</p>

                <form className={LoginStyle.form} onSubmit={handleLogin}>
                    <div className={LoginStyle.inputGroup}>
                        <label htmlFor="login-email" className={LoginStyle.inputLabel}>E-mail</label>
                        <input
                            id="login-email" autoComplete="email"
                            className={LoginStyle.input}
                            type="email"
                            placeholder="Digite seu e-mail"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        
                    </div>
                    <div className={LoginStyle.inputGroup}>
                        <label htmlFor="login-senha" className={LoginStyle.inputLabel}>Senha</label>
                        <div className="relative">
                            <input
                                id="login-senha" autoComplete="current-password"
                                className={LoginStyle.input}
                                type={mostrarSenha ? "text" : "password"}
                                placeholder="Digite sua senha"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setMostrarSenha(!mostrarSenha)}
                                className={LoginStyle.mostrarSenhaBtn}
                                aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                                aria-pressed={mostrarSenha}
                            >
                                {mostrarSenha ? <IconOlhoFechado /> : <IconOlho />}
                            </button>
                        </div>
                        <NavLink to="/cadastro" className={LoginStyle.anchor} onClick={onClose}>
                            Primeira vez? Crie sua conta
                        </NavLink>
                        <NavLink to="/esqueciSenha" className={LoginStyle.anchor} onClick={onClose}>
                            Esqueceu sua senha?
                        </NavLink>
                    </div>

                    {erro && <p role="alert" className={LoginStyle.error}>{erro}</p>}

                    <button className={LoginStyle.button} type="submit" disabled={carregando}>
                        {carregando ? 'Entrando…' : 'Entrar'}
                    </button>


                    <button className={LoginStyle.buttonOutline} type="button" onClick={onClose}>
                        Cancelar
                    </button>

                </form>

                <NavLink to="/admin/login" className={LoginStyle.anchor} onClick={onClose}>
                    Sou funcionário — acesso administrativo
                </NavLink>

            </div>
        </div>
    );
}
