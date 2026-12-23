import { Card, Result } from "antd";

const ComingSoon = ({ title, description }) => (
    <Card>
        <Result
            status="info"
            title={title}
            subTitle={`${description} This section is being built in the next project steps.`}
        />
    </Card>
);

export default ComingSoon;
