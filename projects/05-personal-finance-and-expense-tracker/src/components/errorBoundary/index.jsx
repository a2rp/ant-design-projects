import { Component } from "react";
import { Button, Result } from "antd";
import { ReloadOutlined } from "@ant-design/icons";

class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Finance tracker render error", error, errorInfo);
    }

    render() {
        if (!this.state.hasError) return this.props.children;

        return (
            <Result
                status="error"
                title="This page could not be displayed"
                subTitle="Reload the demo to try again. Your sample changes are not saved."
                extra={<Button type="primary" icon={<ReloadOutlined />} onClick={() => window.location.reload()}>Reload page</Button>}
            />
        );
    }
}

export default ErrorBoundary;
