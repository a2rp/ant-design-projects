import { Card, Typography } from "antd";

import PageShell from "../../components/pageShell";

const Overview = () => (
    <PageShell
        eyebrow="DESIGN SYSTEM WORKSPACE"
        title="Build a theme that feels like your brand."
        description="Tune Ant Design tokens, compare component states, and keep reusable theme presets together."
    >
        <Card>
            <Typography.Paragraph>
                Your live theme overview will appear here.
            </Typography.Paragraph>
        </Card>
    </PageShell>
);

export default Overview;
