import Header from '../components/Header/NavBar/Index'
import Footer from '../components/Footer'
import AboutUs from '../components/Section/About Us/AboutUs'

export default function AboutUsPage() {
    return (
        <>
            <Header />
            <main id="conteudo">
                <AboutUs />
            </main>
            <Footer />
        </>
    )
}
