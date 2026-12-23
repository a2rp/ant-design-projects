import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    CopyOutlined,
    DeleteOutlined,
    EditOutlined,
    EyeOutlined,
    PlusOutlined,
} from "@ant-design/icons";
import {
    App as AntdApp,
    Button,
    Card,
    Empty,
    Input,
    Popconfirm,
    Select,
    Space,
    Table,
    Tag,
    Typography,
} from "antd";

import { useAppData } from "../../context/appDataContext";
import { formatDate } from "../../utils/formatters";
import styles from "./styles.module.css";

const Forms = () => {
    const { forms, duplicateForm, deleteForm } = useAppData();
    const { message } = AntdApp.useApp();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [category, setCategory] = useState("all");

    const categories = useMemo(
        () => [...new Set(forms.map((form) => form.category).filter(Boolean))].sort(),
        [forms],
    );

    const filteredForms = useMemo(() => {
        const query = search.trim().toLowerCase();

        return forms.filter((form) => {
            const matchesQuery =
                !query ||
                [form.name, form.description, form.category, form.owner]
                    .filter(Boolean)
                    .some((value) => value.toLowerCase().includes(query));

            return (
                matchesQuery &&
                (status === "all" || form.status.toLowerCase() === status) &&
                (category === "all" || form.category === category)
            );
        });
    }, [category, forms, search, status]);

    const columns = [
        {
            title: "Form template",
            dataIndex: "name",
            key: "name",
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (name, form) => (
                <div className={styles.formName}>
                    <NavLink to={`/forms/${form.id}`}>{name}</NavLink>
                    <Typography.Text type="secondary" ellipsis>
                        {form.description}
                    </Typography.Text>
                </div>
            ),
        },
        {
            title: "Category",
            dataIndex: "category",
            key: "category",
            responsive: ["sm"],
            sorter: (a, b) => (a.category ?? "").localeCompare(b.category ?? ""),
            render: (value) => value || "Uncategorized",
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            filters: [
                { text: "Published", value: "Published" },
                { text: "Draft", value: "Draft" },
            ],
            onFilter: (value, form) => form.status === value,
            render: (value) => (
                <Tag color={value === "Published" ? "green" : "default"}>
                    {value}
                </Tag>
            ),
        },
        {
            title: "Fields",
            key: "fields",
            align: "right",
            sorter: (a, b) => a.fields.length - b.fields.length,
            render: (_, form) => form.fields.length,
        },
        {
            title: "Responses",
            dataIndex: "submissions",
            key: "submissions",
            align: "right",
            responsive: ["md"],
            sorter: (a, b) => a.submissions - b.submissions,
        },
        {
            title: "Updated",
            dataIndex: "updatedAt",
            key: "updatedAt",
            responsive: ["lg"],
            sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
            render: formatDate,
        },
        {
            title: "Actions",
            key: "actions",
            fixed: "right",
            render: (_, form) => (
                <Space size={4}>
                    <NavLink
                        to={`/forms/${form.id}?preview=1`}
                        className={styles.iconAction}
                        aria-label={`Preview ${form.name}`}
                        title="Preview"
                    >
                        <EyeOutlined />
                    </NavLink>
                    <NavLink
                        to={`/forms/${form.id}`}
                        className={styles.iconAction}
                        aria-label={`Edit ${form.name}`}
                        title="Edit"
                    >
                        <EditOutlined />
                    </NavLink>
                    <Button
                        type="text"
                        size="small"
                        icon={<CopyOutlined />}
                        aria-label={`Duplicate ${form.name}`}
                        title="Duplicate"
                        onClick={() => {
                            duplicateForm(form.id);
                            message.success(`“${form.name}” was duplicated.`);
                        }}
                    />
                    <Popconfirm
                        title="Delete this form?"
                        description="This removes the template from this browser's demo data."
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => {
                            deleteForm(form.id);
                            message.success("Form deleted.");
                        }}
                    >
                        <Button
                            danger
                            type="text"
                            size="small"
                            icon={<DeleteOutlined />}
                            aria-label={`Delete ${form.name}`}
                            title="Delete"
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>Forms</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Create reusable templates and manage their publishing status.
                    </Typography.Paragraph>
                </div>
                <NavLink
                    to="/forms/new"
                    className={`ant-btn ant-btn-primary ${styles.createButton}`}
                >
                    <PlusOutlined />
                    Create form
                </NavLink>
            </div>

            <Card className={styles.tableCard}>
                <div className={styles.filters}>
                    <Input.Search
                        allowClear
                        placeholder="Search forms, category, or owner"
                        aria-label="Search forms"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                    <Select
                        aria-label="Filter forms by status"
                        value={status}
                        onChange={setStatus}
                        options={[
                            { label: "All statuses", value: "all" },
                            { label: "Published", value: "published" },
                            { label: "Draft", value: "draft" },
                        ]}
                    />
                    <Select
                        aria-label="Filter forms by category"
                        value={category}
                        onChange={setCategory}
                        options={[
                            { label: "All categories", value: "all" },
                            ...categories.map((value) => ({
                                label: value,
                                value,
                            })),
                        ]}
                    />
                </div>

                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredForms}
                    pagination={{ pageSize: 8, showSizeChanger: true }}
                    locale={{
                        emptyText: (
                            <Empty
                                description={
                                    forms.length
                                        ? "No forms match these filters"
                                        : "Create your first form template"
                                }
                            />
                        ),
                    }}
                    scroll={{ x: 820 }}
                />
            </Card>
        </div>
    );
};

export default Forms;
