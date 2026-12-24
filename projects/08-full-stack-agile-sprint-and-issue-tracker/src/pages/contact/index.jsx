import styles from "./styles.module.css";

const Contact = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>Contact</h1>

                <p className={styles.description}>
                    Welcome to the contact page.
                </p>
            </div>
        </section>
    );
};

export default Contact;
