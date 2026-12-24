import styles from "./styles.module.css";

const About = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>About</h1>

                <p className={styles.description}>Welcome to the about page.</p>
            </div>
        </section>
    );
};

export default About;
