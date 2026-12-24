import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";

import styles from "./App.module.css";

const App = () => {
    return (
        <div className={styles.wrapper}>
            <ScrollToTop />
            <DocumentTitle />

            <Header />

            <main className={styles.main}>
                <AppRoutes />
            </main>

            <Footer />

            <GoTop />
        </div>
    );
};

export default App;
