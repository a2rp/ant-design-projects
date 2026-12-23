import { Component } from "react";
import { Button, Result } from "antd";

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
            return <Result status="500" title="Something went wrong" subTitle="The page could not be displayed. Reload it to try again." extra={<Button type="primary" onClick={this.handleReload}>Reload page</Button>} />;
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
