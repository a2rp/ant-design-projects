import styles from "./styles.module.css";

const Home = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h1 className={styles.title}>Home</h1>

                <p className={styles.description}>Welcome to the home page.</p>
            </div>
        </section>
    );
};

export default Home;
