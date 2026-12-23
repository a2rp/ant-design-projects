import { Button, Result } from "antd";
import { NavLink } from "react-router-dom";

const NotFound = () => {
    return (
        <Result
            status="404"
            title="Page not found"
            subTitle="This route is not part of the Ant Design component showcase."
            extra={
                <NavLink to="/">
                    <Button type="primary">Back to home</Button>
                </NavLink>
            }
        />
    );
};

export default NotFound;
