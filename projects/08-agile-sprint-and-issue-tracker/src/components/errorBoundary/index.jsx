import { Component } from "react";
import { Button, Result } from "antd";
import { ReloadOutlined } from "@ant-design/icons";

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
                        <Result
                            status="error"
                            title="Something went wrong"
                            subTitle="An unexpected error occurred. Please reload the page."
                            extra={
                                <Button
                                    type="primary"
                                    icon={<ReloadOutlined />}
                                    onClick={this.handleReload}
                                >
                                    Reload page
                                </Button>
                            }
                        />
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
