import { useState } from "react";
import { IconOlho, IconOlhoFechado } from "../ui/Icons";
import { NavLink } from "react-router";
import { AdminLoginStyle } from "./styles";
import useAdminLogin from "../../hooks/useAdminLogin";

export default function AdminLogin() {
    const { email, setEmail, senha, setSenha, erro, carregando, handleLogin } = useAdminLogin();
    const [mostrarSenha, setMostrarSenha] = useState(false);

    return (
        <>
            <main id="conteudo" className={AdminLoginStyle.section}>
                <div className={AdminLoginStyle.card}>
                    <h1 className={AdminLoginStyle.title}>Área ADM</h1>
                    <h2 className={AdminLoginStyle.subtitle}>Acesso restrito a funcionários autorizados</h2>

                    <form className={AdminLoginStyle.form} onSubmit={handleLogin}>
                        <div className={AdminLoginStyle.inputGroup}>
                            <label htmlFor="adm-usuario" className={AdminLoginStyle.inputLabel}>Usuário</label>
                            <input id="adm-usuario"
                                className={AdminLoginStyle.input}
                                type="text"
                                placeholder="Digite seu usuário"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className={AdminLoginStyle.inputGroup}>
                            <label htmlFor="adm-senha" className={AdminLoginStyle.inputLabel}>Senha</label>
                            <div className={AdminLoginStyle.inputWrapper}>
                                <input id="adm-senha"
                                    className={AdminLoginStyle.input}
                                    type={mostrarSenha ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarSenha(!mostrarSenha)} aria-label="Mostrar ou ocultar senha"
                                    className={AdminLoginStyle.mostrarSenhaBtn}
                                >
                                    {mostrarSenha ? <IconOlhoFechado /> : <IconOlho />}
                                </button>
                            </div>
                        </div>

                        {erro && <p className={AdminLoginStyle.error}>{erro}</p>}

                        <button className={AdminLoginStyle.button} type="submit" disabled={carregando}>
                            {carregando ? 'Carregando...' : 'Entrar no Dashboard'}
                        </button>

                        <NavLink to="/login">
                            <button className={AdminLoginStyle.buttonOutline} type="button">
                                Voltar para o login
                            </button>
                        </NavLink>
                    </form>

                </div>
            </main>
        </>
    )
}
