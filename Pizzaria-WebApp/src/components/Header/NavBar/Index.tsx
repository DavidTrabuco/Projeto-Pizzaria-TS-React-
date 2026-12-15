import { useEffect } from "react";
import { NavLink } from "react-router";
import { NavBarStyles } from "./styles"
import logo from "../../../share/Logo/Logo.png";
import Login from "../../Login/Login";
import useNavbar from "../../../hooks/useNavbar";
import { IconFechar } from "../../ui/Icons";

interface NavItem {
    nome: string;
    to: string;
}

const links: NavItem[] = [
    { nome: "Início", to: "/" },
    { nome: "Sobre", to: "/about" },
    { nome: "Cardápio", to: "/menu" },
    { nome: "Aplicativo", to: "/app" },
    { nome: "Novidades", to: "/newsletter" },
    { nome: "Contato", to: "/contact" },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? NavBarStyles.itemAtivo : NavBarStyles.itemMenuTheme;

export default function Index() {
    const { menuAberto, setMenuAberto, loginOpen, setLoginOpen, nomeUsuario, fecharMenu, handleSair } = useNavbar();

    useEffect(() => {
        if (!menuAberto) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") fecharMenu(); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [menuAberto, fecharMenu]);

    return (
        <>
            <nav className={NavBarStyles.backgroundColor} aria-label="Principal">
                <div className={NavBarStyles.default}>

                    <NavLink to="/" aria-label="Pizza House, página inicial">
                        <img src={logo} alt="" width={120} height={120} className={NavBarStyles.NavbarLogo} />
                    </NavLink>

                    <ul className={NavBarStyles.navCenter}>
                        {links.map((link) => (
                            <li key={link.to}>
                                <NavLink to={link.to} end={link.to === "/"} className={linkClass}>
                                    {link.nome}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className={NavBarStyles.buttonGroup}>
                        <NavLink to="/reservation" className={NavBarStyles.button}>Reservar mesa</NavLink>

                        {nomeUsuario ? (
                            <div className="hidden md:flex items-center gap-3">
                                <span className={NavBarStyles.itemTheme}>Olá, {nomeUsuario}</span>
                                <button className={NavBarStyles.buttonLoginVisivel} onClick={handleSair}>
                                    Sair
                                </button>
                            </div>
                        ) : (
                            <button
                                className={NavBarStyles.buttonLogin}
                                onClick={() => setLoginOpen(true)}
                            >
                                Entrar
                            </button>
                        )}

                        <button
                            className={NavBarStyles.hamburger}
                            onClick={() => setMenuAberto(!menuAberto)}
                            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                            aria-expanded={menuAberto}
                            aria-controls="menu-mobile"
                        >
                            {menuAberto ? <IconFechar width={26} height={26} /> : (
                                <>
                                    <span className={NavBarStyles.hamburgerLine}></span>
                                    <span className={NavBarStyles.hamburgerLine}></span>
                                    <span className={NavBarStyles.hamburgerLine}></span>
                                </>
                            )}
                        </button>
                    </div>

                </div>

                {menuAberto && (
                    <div id="menu-mobile" className={NavBarStyles.mobileMenu}>
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === "/"}
                                className={NavBarStyles.mobileLink}
                                onClick={fecharMenu}
                            >
                                {link.nome}
                            </NavLink>
                        ))}
                        <NavLink to="/reservation" className={NavBarStyles.mobileLink} onClick={fecharMenu}>Reservar mesa</NavLink>
                        {nomeUsuario ? (
                            <button className={NavBarStyles.mobileLink} onClick={() => { handleSair(); fecharMenu(); }}>Sair ({nomeUsuario})</button>
                        ) : (
                            <button className={NavBarStyles.mobileLinkDestaque} onClick={() => { setLoginOpen(true); fecharMenu(); }}>Entrar</button>
                        )}
                    </div>
                )}
            </nav>

            <Login
                isOpen={loginOpen}
                onClose={() => setLoginOpen(false)}
            />
        </>
    )
}
