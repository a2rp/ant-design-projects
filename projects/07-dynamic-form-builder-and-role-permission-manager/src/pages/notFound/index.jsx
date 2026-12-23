import { NavLink } from "react-router-dom";
import { Result } from "antd";

import styles from "./styles.module.css";

const NotFound = () => {
    return (
        <section className={styles.wrapper} aria-labelledby="not-found-title">
            <Result
                status="404"
                title={<span id="not-found-title">Page not found</span>}
                subTitle="This workspace route does not exist."
                extra={
                    <NavLink to="/" className="ant-btn ant-btn-primary">
                        Back to overview
                    </NavLink>
                }
            />
        </section>
    );
};

export default NotFound;
