import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <section className={styles.notFound} aria-labelledby="not-found-title">
            <p className={styles.statusCode}>404</p>
            <h1 id="not-found-title">Page not found</h1>
            <p className={styles.description}>
                The page you are looking for does not exist or may have moved.
            </p>
            <button type="button" onClick={() => navigate("/home")}>
                Back to home
            </button>
        </section>
    );
};

export default NotFound;
