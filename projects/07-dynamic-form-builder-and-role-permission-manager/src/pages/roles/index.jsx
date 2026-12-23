import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    DeleteOutlined,
    PlusOutlined,
    SafetyCertificateOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import {
    App as AntdApp,
    Button,
    Card,
    Empty,
    Form,
    Input,
    Modal,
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

const Roles = () => {
    const { roles, createRole, deleteRole } = useAppData();
    const { message } = AntdApp.useApp();
    const [form] = Form.useForm();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [modalOpen, setModalOpen] = useState(false);

    const filteredRoles = useMemo(() => {
        const query = search.trim().toLowerCase();
        return roles.filter((role) => {
            const matchesQuery =
                !query ||
                [role.name, role.description]
                    .filter(Boolean)
                    .some((value) => value.toLowerCase().includes(query));
            return (
                matchesQuery &&
                (status === "all" || role.status.toLowerCase() === status)
            );
        });
    }, [roles, search, status]);

    const columns = [
        {
            title: "Role",
            dataIndex: "name",
            key: "name",
            sorter: (a, b) => a.name.localeCompare(b.name),
            render: (name, role) => (
                <div className={styles.roleName}>
                    <NavLink to={`/roles/${role.id}`}>{name}</NavLink>
                    <Typography.Text type="secondary" ellipsis>
                        {role.description}
                    </Typography.Text>
                </div>
            ),
        },
        {
            title: "Members",
            key: "members",
            align: "right",
            sorter: (a, b) => a.members.length - b.members.length,
            render: (_, role) => role.members.length,
        },
        {
            title: "Permissions",
            key: "permissions",
            align: "right",
            responsive: ["sm"],
            sorter: (a, b) => a.permissions.length - b.permissions.length,
            render: (_, role) => role.permissions.length,
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            filters: [
                { text: "Active", value: "Active" },
                { text: "Inactive", value: "Inactive" },
            ],
            onFilter: (value, role) => role.status === value,
            render: (value) => (
                <Tag color={value === "Active" ? "green" : "default"}>
                    {value}
                </Tag>
            ),
        },
        {
            title: "Updated",
            dataIndex: "updatedAt",
            key: "updatedAt",
            responsive: ["md"],
            sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
            render: formatDate,
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, role) => (
                <Space>
                    <NavLink to={`/roles/${role.id}`}>View role</NavLink>
                    {role.name !== "Administrator" && (
                        <Popconfirm
                            title="Delete this role?"
                            description="Members will lose this demo role assignment."
                            okText="Delete"
                            okButtonProps={{ danger: true }}
                            onConfirm={() => {
                                deleteRole(role.id);
                                message.success("Role deleted.");
                            }}
                        >
                            <Button
                                danger
                                type="text"
                                size="small"
                                icon={<DeleteOutlined />}
                                aria-label={`Delete ${role.name}`}
                            />
                        </Popconfirm>
                    )}
                </Space>
            ),
        },
    ];

    const handleCreate = async (values) => {
        const roleId = createRole({
            ...values,
            members: [],
            permissions: [],
        });
        setModalOpen(false);
        form.resetFields();
        message.success("Role created.");
        return roleId;
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>Roles</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Define workspace roles and review the access each role receives.
                    </Typography.Paragraph>
                </div>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setModalOpen(true)}
                >
                    Create role
                </Button>
            </div>

            <Card className={styles.tableCard}>
                <div className={styles.filters}>
                    <Input.Search
                        allowClear
                        aria-label="Search roles"
                        placeholder="Search roles"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                    <Select
                        aria-label="Filter roles by status"
                        value={status}
                        onChange={setStatus}
                        options={[
                            { label: "All statuses", value: "all" },
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ]}
                    />
                </div>
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredRoles}
                    pagination={{ pageSize: 8 }}
                    locale={{
                        emptyText: (
                            <Empty
                                description={
                                    roles.length
                                        ? "No roles match these filters"
                                        : "Create your first workspace role"
                                }
                            />
                        ),
                    }}
                    scroll={{ x: 720 }}
                />
            </Card>

            <Modal
                title="Create role"
                open={modalOpen}
                onCancel={() => {
                    setModalOpen(false);
                    form.resetFields();
                }}
                onOk={() => form.submit()}
                okText="Create role"
                destroyOnHidden
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreate}
                    initialValues={{ status: "Active" }}
                >
                    <Form.Item
                        label="Role name"
                        name="name"
                        rules={[
                            { required: true, message: "Enter a role name." },
                            {
                                validator: async (_, value) => {
                                    if (
                                        value &&
                                        roles.some(
                                            (role) =>
                                                role.name.toLowerCase() ===
                                                value.trim().toLowerCase(),
                                        )
                                    ) {
                                        throw new Error("A role with this name already exists.");
                                    }
                                },
                            },
                        ]}
                    >
                        <Input maxLength={60} showCount />
                    </Form.Item>
                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[{ required: true, message: "Add a short description." }]}
                    >
                        <Input.TextArea rows={3} maxLength={180} showCount />
                    </Form.Item>
                    <Form.Item label="Status" name="status">
                        <Select
                            options={[
                                { label: "Active", value: "Active" },
                                { label: "Inactive", value: "Inactive" },
                            ]}
                        />
                    </Form.Item>
                </Form>
            </Modal>

            <Card size="small" className={styles.tipCard}>
                <Space>
                    <SafetyCertificateOutlined />
                    <Typography.Text type="secondary">
                        Assign permissions to each role from the Permissions section.
                    </Typography.Text>
                    <NavLink to="/permissions">Open permissions</NavLink>
                    <TeamOutlined />
                </Space>
            </Card>
        </div>
    );
};

export default Roles;
