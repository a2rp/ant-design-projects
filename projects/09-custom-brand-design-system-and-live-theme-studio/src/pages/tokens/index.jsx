import { Card, Typography } from "antd";

import PageShell from "../../components/pageShell";

const Tokens = () => (
    <PageShell
        eyebrow="TOKEN REFERENCE"
        title="Token Explorer"
        description="Inspect the seed, alias, and component-level values that shape the current theme."
    >
        <Card>
            <Typography.Paragraph>
                Searchable token details will appear here.
            </Typography.Paragraph>
        </Card>
    </PageShell>
);

export default Tokens;
