import { Button, Result } from "antd";
import { NavLink } from "react-router-dom";

const NotFound = () => {
    return (
        <Result status="404" title="Page not found" subTitle="The ERP page you’re looking for does not exist." extra={<Button type="primary"><NavLink to="/">Back to overview</NavLink></Button>} />
    );
};

export default NotFound;
