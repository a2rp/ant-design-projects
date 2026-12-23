import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTopButton from "./components/scrollToTopButton";
import ScrollToTop from "./components/scrollToTop";
import AppRoutes from "./AppRoutes.jsx";
import styles from "./App.styles.module.css";

const App = () => {
    return (
        <div className={styles.app}>
            <ScrollToTop />
            <Header />

            <main className={styles.appMain}>
                <AppRoutes />
            </main>

            <Footer />
            <ScrollToTopButton />
        </div>
    );
};

export default App;
