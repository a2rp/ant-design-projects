import { Card, Typography } from "antd";

import PageShell from "../../components/pageShell";

const Components = () => (
    <PageShell
        eyebrow="INTERACTIVE PREVIEWS"
        title="Component Gallery"
        description="See how the active tokens affect real Ant Design controls, feedback, and data display."
    >
        <Card>
            <Typography.Paragraph>
                Interactive component examples will appear here.
            </Typography.Paragraph>
        </Card>
    </PageShell>
);

export default Components;
