import { Affix, App, BorderBeam, Button, Card, ConfigProvider, Typography } from "antd";

const OtherPreview = ({ componentName }) => {
    switch (componentName) {
        case "Affix":
            return <Affix offsetTop={16}><Button type="primary">Pinned action</Button></Affix>;
        case "App":
            return <App><Card>App provides contextual message, notification, and modal APIs.</Card></App>;
        case "BorderBeam":
            return <BorderBeam duration={8}><Card>Decorative border around featured content.</Card></BorderBeam>;
        case "ConfigProvider":
            return <ConfigProvider theme={{ token: { colorPrimary: "#595959" } }}><Button type="primary">Locally themed button</Button></ConfigProvider>;
        case "Util":
            return <Card title="Utilities"><Typography.Paragraph>Ant Design utilities include TypeScript helpers such as GetProps and GetRef. They help derive component prop and ref types and are used at development time.</Typography.Paragraph><Typography.Text code>import type &#123; GetProps &#125; from "antd";</Typography.Text></Card>;
        default:
            return null;
    }
};

export default OtherPreview;
