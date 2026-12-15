import Header from '../components/Header/NavBar/Index'
import Footer from '../components/Footer'
import AppPromotion from '../components/Section/AppPromo/AppPromotion'

export default function AppPage() {
    return (
        <>
            <Header />
            <main id="conteudo">
                <AppPromotion />
            </main>
            <Footer />
        </>
    )
}
