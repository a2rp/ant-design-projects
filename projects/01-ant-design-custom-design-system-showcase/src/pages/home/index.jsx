import styles from "./styles.module.css";

const Home = () => {
    return (
        <section className={styles.home} aria-labelledby="home-title">
            <div className={styles.homeContent}>
                <p className={styles.eyebrow}>Ant Design showcase</p>
                <h1 id="home-title">A design system built for clarity.</h1>
                <p className={styles.description}>
                    A simple starting point for exploring thoughtful foundations,
                    reusable interface patterns, and calm, consistent product design.
                </p>
            </div>
        </section>
    );
};

export default Home;
