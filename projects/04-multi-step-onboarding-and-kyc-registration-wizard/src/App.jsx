import BrandHeader from "./components/BrandHeader/index.jsx";
import PageFooter from "./components/PageFooter/index.jsx";
import styles from "./App.module.css";

const App = () => (
    <div className={styles.app}>
        <BrandHeader />
        <main className={styles.main} id="main-content">
            <section className={styles.placeholder} aria-labelledby="welcome-title">
                <span className={styles.eyebrow}>A guided registration experience</span>
                <h1 id="welcome-title">Your onboarding wizard is being prepared.</h1>
                <p>The four-step demo will appear here.</p>
            </section>
        </main>
        <PageFooter />
    </div>
);

export default App;
