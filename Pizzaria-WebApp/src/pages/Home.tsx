import Footer from '../components/Footer'
import Header from '../components/Header/NavBar/Index'
import HomePizza from '../components/Section/Home/Home'

export default function Home() {
    return (
        <>
            <Header />
            <main id="conteudo">
                <HomePizza />
            </main>
            <Footer />
        </>
    )
}
