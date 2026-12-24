import { NavLink } from "react-router-dom";

import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>404</h1>

                <p className={styles.description}>Page not found.</p>

                <NavLink to="/" className={styles.button} data-hover="surface">
                    Back to Home
                </NavLink>
            </div>
        </section>
    );
};

export default NotFound;
