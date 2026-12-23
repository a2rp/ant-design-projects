import BrandHeader from "./components/BrandHeader/index.jsx";
import PageFooter from "./components/PageFooter/index.jsx";
import OnboardingWizard from "./pages/OnboardingWizard/index.jsx";
import styles from "./App.module.css";

const App = () => (
    <div className={styles.app}>
        <a className={styles.skipLink} href="#main-content">Skip to main content</a>
        <BrandHeader />
        <main className={styles.main} id="main-content" tabIndex="-1">
            <OnboardingWizard />
        </main>
        <PageFooter />
    </div>
);

export default App;
