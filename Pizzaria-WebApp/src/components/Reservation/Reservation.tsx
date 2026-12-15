import { NavLink } from "react-router";
import { ReservationStyle as S } from "./style";
import { mascaraTelefone } from "./utils";
import { IconAviso } from "../ui/Icons";
import { useReservation } from "../../hooks/useReservation";

export default function Reservation() {
    const { nome, setNome, pessoas, setPessoas, data, setData, horario, setHorario, contato, setContato, erros, enviando, enviado, dataRef, horarioRef, handleSubmit, erroLogar } = useReservation();

    const estaLogado = !!localStorage.getItem('token_usuario');

    return (
        <>
            <main id="conteudo" className={S.section}>
                <div className={S.card}>

                    <h1 className={S.title}>Reservar mesa</h1>
                    <p className={S.subtitle}>Funcionamos de terça a domingo, das 18h às 23h.</p>

                    {!estaLogado && (
                        <div className={S.avisoLogin}>
                            <IconAviso className="shrink-0" />
                            <span>
                                Você precisa estar logado para fazer uma reserva.{' '}
                                <NavLink to="/login" className={S.avisoLoginLink}>Fazer login</NavLink>
                            </span>
                        </div>
                    )}

                    {enviando && <p role="status" className={S.sucess}>Enviando reserva…</p>}
                    {enviado && <p role="status" className={S.sucess}>Reserva realizada com sucesso!</p>}

                    <form className={S.form} onSubmit={handleSubmit}>
                        <div className={S.inputGroup}>
                            <label htmlFor="res-nome" className={S.inputLabel}>Nome</label>
                            <input
                                id="res-nome"
                                className={S.input}
                                type="text"
                                placeholder="Nome para a reserva" autoComplete="name"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                            />
                            {erros.nome && <span role="alert" className={S.erro}>{erros.nome}</span>}
                        </div>
                        <div className={S.inputGroup}>
                            <label htmlFor="res-pessoas" className={S.inputLabel}>Pessoas</label>
                            <input
                                id="res-pessoas"
                                className={S.input}
                                type="number"
                                placeholder="Quantas pessoas?" min={1} inputMode="numeric"
                                value={pessoas}
                                onChange={(e) => setPessoas(e.target.value)}
                            />
                            {erros.pessoas && <span role="alert" className={S.erro}>{erros.pessoas}</span>}
                        </div>
                        <div className={S.inputGroup}>
                            <label htmlFor="res-data" className={S.inputLabel}>Data</label>
                            <input
                                id="res-data"
                                className={S.input}
                                type="date"
                                min={new Date().toISOString().split('T')[0]}
                                value={data}
                                ref={dataRef}
                                onClick={() => dataRef.current?.showPicker()}
                                onChange={(e) => setData(e.target.value)}
                                onKeyDown={(e) => { if (e.key !== "Tab") e.preventDefault(); }}
                            />
                            {erros.data && <span role="alert" className={S.erro}>{erros.data}</span>}
                        </div>
                        <div className={S.inputGroup}>
                            <label htmlFor="res-horario" className={S.inputLabel}>Horário</label>
                            <input
                                id="res-horario"
                                className={S.input}
                                type="time"
                                min="18:00"
                                max="22:59"
                                value={horario}
                                ref={horarioRef}
                                onClick={() => horarioRef.current?.showPicker()}
                                onChange={(e) => setHorario(e.target.value)}
                                onKeyDown={(e) => { if (e.key !== "Tab") e.preventDefault(); }}
                            />
                            {erros.horario && <span role="alert" className={S.erro}>{erros.horario}</span>}
                        </div>
                        <div className={S.inputGroup}>
                            <label htmlFor="res-contato" className={S.inputLabel}>Contato</label>
                            <input
                                id="res-contato"
                                className={S.input}
                                type="tel"
                                placeholder="(XX) XXXXX-XXXX"
                                value={contato}
                                onChange={(e) => setContato(mascaraTelefone(e.target.value))}
                            />
                            {erros.contato && <span className={S.erro}>{erros.contato}</span>}
                        </div>

                        <button className={S.button} type="submit" disabled={enviando || !estaLogado}>
                            {enviando ? 'Enviando...' : 'Reservar'}
                        </button>
                        {erroLogar && <span className={S.erro}>{erroLogar}</span>}
                    </form>
                    <NavLink to="/" className={S.buttonOutline}>Voltar para o início</NavLink>

                </div>
            </main>
        </>
    )
}
