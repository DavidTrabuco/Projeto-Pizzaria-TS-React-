
import { SenhaStyles } from "./styles";
import useEsqueciSenha from "../../../hooks/useEsqueciSenha";
import { NavLink } from "react-router";

export default function SenhaScreen() {
    const { email, setEmail, senhaAtual, setSenhaAtual, novaSenha, setNovaSenha, confirmarSenha, setConfirmarSenha, erro, sucesso, carregando, handleSubmit } = useEsqueciSenha();
    return (
        <>
            <main id="conteudo" className={SenhaStyles.section}>
                <div className={SenhaStyles.card}>
                    <h1 className={SenhaStyles.title}>Redefinir Senha</h1>
                    <h2 className={SenhaStyles.subtitle}>Digite seu e-mail, sua senha atual e escolha uma nova senha</h2>

                    <form onSubmit={handleSubmit} className={SenhaStyles.form}>
                        <div className={SenhaStyles.inputGroup}>
                            <label htmlFor="sn-e-mail" className={SenhaStyles.inputLabel}>E-mail</label>
                            <input id="sn-e-mail"
                                className={SenhaStyles.input}
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className={SenhaStyles.inputGroup}>
                            <label htmlFor="sn-senha-atual" className={SenhaStyles.inputLabel}>Senha Atual</label>
                            <input id="sn-senha-atual"
                                className={SenhaStyles.input}
                                type="password"
                                placeholder="Digite sua senha atual"
                                value={senhaAtual}
                                onChange={(e) => setSenhaAtual(e.target.value)}
                            />
                        </div>

                        <div className={SenhaStyles.inputGroup}>
                            <label htmlFor="sn-nova-senha" className={SenhaStyles.inputLabel}>Nova Senha</label>
                            <input id="sn-nova-senha"
                                className={SenhaStyles.input}
                                type="password"
                                placeholder="Digite sua nova senha"
                                value={novaSenha}
                                onChange={(e) => setNovaSenha(e.target.value)}
                            />
                        </div>

                        <div className={SenhaStyles.inputGroup}>
                            <label htmlFor="sn-confirmar-nova-senha" className={SenhaStyles.inputLabel}>Confirmar Nova Senha</label>
                            <input id="sn-confirmar-nova-senha"
                                className={SenhaStyles.input}
                                type="password"
                                placeholder="Confirme sua nova senha"
                                value={confirmarSenha}
                                onChange={(e) => setConfirmarSenha(e.target.value)}
                            />
                        </div>

                        {erro && <p className={SenhaStyles.erro}>{erro}</p>}
                        {sucesso && <p className={SenhaStyles.sucess}>{sucesso}</p>}

                        <button className={SenhaStyles.button} type="submit" disabled={carregando}>
                            {carregando ? 'Aguarde...' : 'Redefinir Senha'}
                        </button>

                        <button className={SenhaStyles.buttonOutline} type="button">
                            <NavLink to="/login">Voltar para Login</NavLink>
                            </button>
                    </form>
                </div>
            </main>
        </>
    );
}
