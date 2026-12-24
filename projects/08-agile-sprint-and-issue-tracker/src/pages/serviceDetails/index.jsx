import { useLocation } from "react-router-dom";

import { config } from "../../config";

import styles from "./styles.module.css";

const ServiceDetails = () => {
    const { pathname } = useLocation();

    const page = config.routes.find(({ path }) => path === pathname);

    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>{page?.label || "Services"}</h1>

                <p className={styles.description}>
                    Welcome to the {page?.label || "Services"} page.
                </p>
            </div>
        </section>
    );
};

export default ServiceDetails;
