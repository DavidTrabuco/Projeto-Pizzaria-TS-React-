import Header from '../components/Header/NavBar/Index'
import Footer from '../components/Footer'
import Newsletter from '../components/Section/Newsletter/Newsletter'

export default function NewsletterPage() {
    return (
        <>
            <Header />
            <main id="conteudo">
                <Newsletter />
            </main>
            <Footer />
        </>
    )
}
