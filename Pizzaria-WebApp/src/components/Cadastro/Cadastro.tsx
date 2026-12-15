import { useState } from "react"
import { IconOlho, IconOlhoFechado } from "../ui/Icons";
import { NavLink } from "react-router"
import { CadastroStyle } from "./style"
import { useCadastro } from "../../hooks/useCadastro"
import { mascaraTelefone } from "./utils"

export default function Cadastro() {
    const { nome, setNome, email, setEmail, password, setPassword, confirmPassword, setConfirmPassword, contato, setContato, erros, enviado, handleSubmit } = useCadastro();
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirm, setMostrarConfirm] = useState(false);

    return (
        <>
            <main id="conteudo" className={CadastroStyle.section}>
                <div className={CadastroStyle.card}>
                    <h1 className={CadastroStyle.title}>Cadastro</h1>
                    <h2 className={CadastroStyle.subtitle}>Cadastre sua conta para gerenciar suas reservas</h2>

                    {enviado && (
                        <p className={CadastroStyle.sucess}>Cadastro realizado com sucesso!</p>
                    )}

                    <form className={CadastroStyle.form} onSubmit={handleSubmit}>
                        <div className={CadastroStyle.inputGroup}>
                            <label htmlFor="cad-digite-seu-nome-para-cadastro" className={CadastroStyle.inputLabel}>Digite seu nome para cadastro</label>
                            <input id="cad-digite-seu-nome-para-cadastro"
                                className={CadastroStyle.input}
                                type="text"
                                placeholder="Digite seu nome "
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                            {erros.nome && <span role="alert" className={CadastroStyle.erro}>{erros.nome}</span>}
                        </div>
                        <div className={CadastroStyle.inputGroup}>
                            <label htmlFor="cad-digite-um-email-para-cadastro" className={CadastroStyle.inputLabel}>Digite um email para cadastro</label>
                            <input id="cad-digite-um-email-para-cadastro"
                                className={CadastroStyle.input}
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            {erros.email && <span role="alert" className={CadastroStyle.erro}>{erros.email}</span>}
                        </div>

                        <div className={CadastroStyle.inputGroup}>
                            <label htmlFor="cad-senha" className={CadastroStyle.inputLabel}>Senha</label>
                            <div className="relative">
                                <input id="cad-senha"
                                    className={CadastroStyle.input}
                                    type={mostrarSenha ? "text" : "password"}
                                    placeholder="Digite sua senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarSenha(!mostrarSenha)} aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"} aria-pressed={mostrarSenha}
                                    className={CadastroStyle.mostrarSenhaBtn}
                                >
                                    {mostrarSenha ? <IconOlhoFechado /> : <IconOlho />}
                                </button>
                            </div>
                        </div>

                        <div className={CadastroStyle.inputGroup}>
                            <label htmlFor="cad-confirmar-senha" className={CadastroStyle.inputLabel}>Confirmar senha</label>
                            <div className="relative">
                                <input id="cad-confirmar-senha"
                                    className={CadastroStyle.input}
                                    type={mostrarConfirm ? "text" : "password"}
                                    placeholder="Confirmar sua senha"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarConfirm(!mostrarConfirm)} aria-label={mostrarConfirm ? "Ocultar confirmação de senha" : "Mostrar confirmação de senha"} aria-pressed={mostrarConfirm}
                                    className={CadastroStyle.mostrarSenhaBtn}
                                >
                                    {mostrarConfirm ? <IconOlhoFechado /> : <IconOlho />}
                                </button>
                            </div>
                            {erros.senha && <span role="alert" className={CadastroStyle.erro}>{erros.senha}</span>}
                        </div>
                        <div className={CadastroStyle.inputGroup}>
                            <label htmlFor="cad-digite-um-telefone-para-caso-de-problemas-na-entrega" className={CadastroStyle.inputLabel}>Digite um telefone para caso de problemas na entrega</label>
                            <input id="cad-digite-um-telefone-para-caso-de-problemas-na-entrega"
                                className={CadastroStyle.input}
                                type="tel"
                                placeholder="(XX) XXXXX-XXXX"
                                value={contato}
                                onChange={(e) => setContato(mascaraTelefone(e.target.value))}
                            />
                            {erros.contato && <span role="alert" className={CadastroStyle.erro}>{erros.contato}</span>}
                        </div>

                        <button className={CadastroStyle.button} type="submit">
                            Cadastrar
                        </button>

                        <NavLink to="/">
                            <button className={CadastroStyle.buttonOutline} type="button">
                                Voltar para a página inicial
                            </button>
                        </NavLink>
                    </form>

                </div>
            </main>
        </>
    )
}
