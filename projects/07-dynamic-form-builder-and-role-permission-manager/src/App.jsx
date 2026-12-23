import AppLayout from "./components/appLayout";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";

const App = () => {
    return (
        <>
            <ScrollToTop />
            <DocumentTitle />

            <AppLayout>
                <AppRoutes />
            </AppLayout>

            <GoTop />
        </>
    );
};

export default App;
