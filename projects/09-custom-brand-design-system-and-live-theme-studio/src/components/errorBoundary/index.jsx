import { Component } from "react";
import { ExclamationCircleOutlined, ReloadOutlined } from "@ant-design/icons";

import styles from "./styles.module.css";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error(error, errorInfo);
    }

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className={styles.wrapper}>
                    <div className={styles.container}>
                        <ExclamationCircleOutlined className={styles.icon} />

                        <h1 className={styles.title}>Something went wrong.</h1>

                        <p className={styles.description}>
                            An unexpected error occurred. Please reload the
                            page.
                        </p>

                        <button
                            type="button"
                            className={styles.button}
                            data-hover="surface"
                            onClick={this.handleReload}
                        >
                            <ReloadOutlined />
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
