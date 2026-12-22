import Header from "./components/header";
import Footer from "./components/footer";
import AppRoutes from "./AppRoutes.jsx";
import styles from "./App.styles.module.css";

const App = () => {
    return (
        <div className={styles.app}>
            <Header />

            <main className={styles.appMain}>
                <AppRoutes />
            </main>

            <Footer />
        </div>
    );
};

export default App;
