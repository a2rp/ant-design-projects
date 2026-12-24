import { Card, Typography } from "antd";

import PageShell from "../../components/pageShell";

const Studio = () => (
    <PageShell
        eyebrow="LIVE EDITOR"
        title="Theme Studio"
        description="Adjust brand tokens and see your component system respond in real time."
    >
        <Card>
            <Typography.Paragraph>
                The live token editor will appear here.
            </Typography.Paragraph>
        </Card>
    </PageShell>
);

export default Studio;
