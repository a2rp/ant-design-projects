import { Button, Result } from "antd";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const NotFound = () => (
    <section className={styles.wrapper}>
        <Result
            status="404"
            title="Page not found"
            subTitle="That Ledgerly page does not exist. Choose one of the finance areas to continue."
            extra={<NavLink to="/"><Button type="primary">Back to overview</Button></NavLink>}
        />
    </section>
);

export default NotFound;
