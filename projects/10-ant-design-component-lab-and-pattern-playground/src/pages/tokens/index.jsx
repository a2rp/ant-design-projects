import { useMemo, useState } from "react";
import {
    App,
    Button,
    Card,
    Input,
    Select,
    Space,
    Table,
    Tag,
    Typography,
    theme as antdTheme,
} from "antd";
import { CopyOutlined, SearchOutlined } from "@ant-design/icons";

import PageShell from "../../components/pageShell";
import { useDesignSystem } from "../../design-system/DesignSystemContext";

import styles from "./styles.module.css";

const isColor = (value) =>
    typeof value === "string" &&
    (/^#([\da-f]{3,8})$/i.test(value) || /^rgba?\(/i.test(value));

const TokenValue = ({ value }) => {
    const text = String(value);

    return (
        <Space size={8} className={styles.value}>
            {isColor(value) && (
                <span
                    className={styles.swatch}
                    style={{ backgroundColor: value }}
                    aria-label={`Color ${value}`}
                />
            )}
            <Typography.Text code copyable={{ text }}>
                {text}
            </Typography.Text>
        </Space>
    );
};

const Tokens = () => {
    const { message } = App.useApp();
    const { settings } = useDesignSystem();
    const { token: aliasTokens } = antdTheme.useToken();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const rows = useMemo(() => {
        const seed = Object.entries(settings.tokens).map(([name, value]) => ({
            key: `seed-${name}`,
            name,
            value,
            category: "seed",
            group: "Seed token",
        }));

        const aliases = Object.entries(aliasTokens)
            .filter(([, value]) => ["string", "number"].includes(typeof value))
            .map(([name, value]) => ({
                key: `alias-${name}`,
                name,
                value,
                category: "alias",
                group: "Computed alias token",
            }));

        const component = Object.entries(settings.components).flatMap(
            ([componentName, componentTokens]) =>
                Object.entries(componentTokens).map(([name, value]) => ({
                    key: `component-${componentName}-${name}`,
                    name: `${componentName}.${name}`,
                    value,
                    category: "component",
                    group: "Component token",
                })),
        );

        return [...seed, ...aliases, ...component];
    }, [aliasTokens, settings]);

    const filteredRows = rows.filter((row) => {
        const matchesCategory = category === "all" || row.category === category;
        const query = search.trim().toLowerCase();
        const matchesSearch =
            !query ||
            `${row.name} ${row.value} ${row.group}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    const copyToken = async (record) => {
        try {
            await navigator.clipboard.writeText(String(record.value));
            message.success(`${record.name} copied.`);
        } catch {
            message.error("Clipboard access is unavailable in this browser.");
        }
    };

    const columns = [
        {
            title: "Token",
            dataIndex: "name",
            key: "name",
            sorter: (left, right) => left.name.localeCompare(right.name),
            render: (name, record) => (
                <Space direction="vertical" size={0}>
                    <Typography.Text strong>{name}</Typography.Text>
                    <Typography.Text type="secondary" className={styles.group}>
                        {record.group}
                    </Typography.Text>
                </Space>
            ),
        },
        {
            title: "Current value",
            dataIndex: "value",
            key: "value",
            render: (value) => <TokenValue value={value} />,
        },
        {
            title: "Category",
            dataIndex: "category",
            key: "category",
            width: 160,
            render: (value) => (
                <Tag color={value === "seed" ? "blue" : value === "alias" ? "purple" : "gold"}>
                    {value}
                </Tag>
            ),
        },
        {
            title: "Action",
            key: "action",
            width: 100,
            render: (_, record) => (
                <Button
                    type="text"
                    icon={<CopyOutlined />}
                    aria-label={`Copy ${record.name}`}
                    onClick={() => copyToken(record)}
                />
            ),
        },
    ];

    return (
        <PageShell
            eyebrow="TOKEN REFERENCE"
            title="Token Explorer"
            description="Inspect the seed values you control, computed aliases Ant Design derives, and component-level overrides in the active theme."
        >
            <Space wrap className={styles.explainer}>
                <Card size="small" title="Seed tokens">
                    Brand-level values such as primary color, radius, font, and
                    control height.
                </Card>
                <Card size="small" title="Alias tokens">
                    Computed interface colors, text styles, borders, and
                    surfaces from the active algorithm.
                </Card>
                <Card size="small" title="Component tokens">
                    Focused overrides applied to a specific Ant Design
                    component.
                </Card>
            </Space>

            <Card className={styles.tableCard}>
                <div className={styles.toolbar}>
                    <Input
                        allowClear
                        prefix={<SearchOutlined />}
                        placeholder="Search token name or value"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className={styles.search}
                    />
                    <Select
                        value={category}
                        onChange={setCategory}
                        aria-label="Filter token category"
                        options={[
                            { label: "All categories", value: "all" },
                            { label: "Seed tokens", value: "seed" },
                            { label: "Alias tokens", value: "alias" },
                            { label: "Component tokens", value: "component" },
                        ]}
                        className={styles.filter}
                    />
                </div>
                <Typography.Text type="secondary">
                    Showing {filteredRows.length} of {rows.length} tokens
                </Typography.Text>
                <Table
                    rowKey="key"
                    columns={columns}
                    dataSource={filteredRows}
                    pagination={{ pageSize: 12, showSizeChanger: true }}
                    scroll={{ x: 680 }}
                    className={styles.table}
                />
            </Card>
        </PageShell>
    );
};

export default Tokens;
