import { useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import {
    ArrowLeftOutlined,
    SafetyCertificateOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import {
    App as AntdApp,
    Avatar,
    Button,
    Card,
    Descriptions,
    Form,
    Input,
    Result,
    Space,
    Switch,
    Tabs,
    Tag,
    Typography,
} from "antd";

import { useAppData } from "../../context/appDataContext";
import styles from "./styles.module.css";

const RoleDetails = () => {
    const { roleId } = useParams();
    const { message } = AntdApp.useApp();
    const { roles, permissionGroups, updateRole } = useAppData();
    const role = roles.find((item) => item.id === roleId);
    const [form] = Form.useForm();

    useEffect(() => {
        if (role) {
            form.setFieldsValue({
                name: role.name,
                description: role.description,
                active: role.status === "Active",
            });
        }
    }, [form, role]);

    if (!role) {
        return (
            <Card>
                <Result
                    status="404"
                    title="Role not found"
                    subTitle="This role may have been deleted from the local demo data."
                    extra={
                        <NavLink to="/roles" className="ant-btn ant-btn-primary">
                            Back to roles
                        </NavLink>
                    }
                />
            </Card>
        );
    }

    const permissionLabels = permissionGroups.flatMap((group) =>
        group.children
            .filter(({ key }) => role.permissions.includes(key))
            .map((permission) => permission.title),
    );

    const saveDetails = (values) => {
        updateRole(role.id, {
            name: values.name.trim(),
            description: values.description.trim(),
            status: values.active ? "Active" : "Inactive",
        });
        message.success("Role details saved.");
    };

    const tabs = [
        {
            key: "overview",
            label: "Overview",
            children: (
                <div className={styles.overviewGrid}>
                    <Card title="Role details">
                        <Form form={form} layout="vertical" onFinish={saveDetails}>
                            <Form.Item
                                label="Role name"
                                name="name"
                                rules={[{ required: true, message: "Enter a role name." }]}
                            >
                                <Input maxLength={60} showCount />
                            </Form.Item>
                            <Form.Item
                                label="Description"
                                name="description"
                                rules={[
                                    { required: true, message: "Add a description." },
                                ]}
                            >
                                <Input.TextArea rows={4} maxLength={180} showCount />
                            </Form.Item>
                            <Form.Item
                                label="Role is active"
                                name="active"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>
                            <Button type="primary" htmlType="submit">
                                Save changes
                            </Button>
                        </Form>
                    </Card>
                    <Card title="Access summary">
                        <Descriptions column={1} size="small">
                            <Descriptions.Item label="Status">
                                <Tag color={role.status === "Active" ? "green" : "default"}>
                                    {role.status}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Members">
                                {role.members.length}
                            </Descriptions.Item>
                            <Descriptions.Item label="Assigned permissions">
                                {role.permissions.length}
                            </Descriptions.Item>
                        </Descriptions>
                        <NavLink
                            to={`/permissions?role=${role.id}`}
                            className={styles.permissionLink}
                        >
                            <SafetyCertificateOutlined />
                            Manage permissions
                        </NavLink>
                    </Card>
                </div>
            ),
        },
        {
            key: "members",
            label: `Members (${role.members.length})`,
            children: (
                <Card title="Role members">
                    {role.members.length ? (
                        <div className={styles.memberGrid}>
                            {role.members.map((name) => (
                                <div className={styles.member} key={name}>
                                    <Avatar>{name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</Avatar>
                                    <Typography.Text>{name}</Typography.Text>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Typography.Text type="secondary">
                            No sample members are assigned to this role.
                        </Typography.Text>
                    )}
                </Card>
            ),
        },
        {
            key: "permissions",
            label: `Permissions (${permissionLabels.length})`,
            children: (
                <Card title="Assigned permissions">
                    {permissionLabels.length ? (
                        <Space wrap>
                            {permissionLabels.map((label) => (
                                <Tag key={label} icon={<SafetyCertificateOutlined />}>
                                    {label}
                                </Tag>
                            ))}
                        </Space>
                    ) : (
                        <Typography.Text type="secondary">
                            No permissions are assigned yet. Add them from the Permissions page.
                        </Typography.Text>
                    )}
                </Card>
            ),
        },
    ];

    return (
        <div className={styles.page}>
            <NavLink to="/roles" className={styles.backLink}>
                <ArrowLeftOutlined />
                Back to roles
            </NavLink>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>{role.name}</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Review members, role status, and current access.
                    </Typography.Paragraph>
                </div>
                <NavLink
                    to={`/permissions?role=${role.id}`}
                    className={`ant-btn ant-btn-default ${styles.permissionButton}`}
                >
                    <TeamOutlined />
                    Edit permissions
                </NavLink>
            </div>
            <Tabs items={tabs} />
        </div>
    );
};

export default RoleDetails;
