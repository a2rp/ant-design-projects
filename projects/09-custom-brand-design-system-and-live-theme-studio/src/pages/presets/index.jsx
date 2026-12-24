import { Card, Typography } from "antd";

import PageShell from "../../components/pageShell";

const Presets = () => (
    <PageShell
        eyebrow="REUSABLE THEMES"
        title="Theme Presets"
        description="Apply a built-in brand direction or save and share your own theme configuration."
    >
        <Card>
            <Typography.Paragraph>
                Built-in and saved presets will appear here.
            </Typography.Paragraph>
        </Card>
    </PageShell>
);

export default Presets;
