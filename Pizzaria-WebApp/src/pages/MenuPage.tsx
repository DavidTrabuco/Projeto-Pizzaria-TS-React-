import Header from '../components/Header/NavBar/Index'
import Footer from '../components/Footer'
import Menu from '../components/Section/Menu/Menu'

export default function MenuPage() {
    return (
        <>
            <Header />
            <main id="conteudo">
                <Menu />
            </main>
            <Footer />
        </>
    )
}
