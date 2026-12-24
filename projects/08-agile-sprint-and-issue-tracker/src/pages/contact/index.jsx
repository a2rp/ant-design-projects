import { useCallback, useEffect, useState } from "react";
import {
    App,
    Avatar,
    Button,
    Card,
    Form,
    Input,
    Modal,
    Select,
    Space,
    Table,
    Tag,
    Typography,
} from "antd";
import { PlusOutlined, TeamOutlined } from "@ant-design/icons";

import { api } from "../../services/api";
import { getRealtimeSocket } from "../../services/realtime";
import LoadError from "../../components/loadError";
import styles from "./styles.module.css";

const roles = [
    { value: "admin", label: "Admin", color: "red", detail: "Manage workspace, members, and all project settings." },
    { value: "manager", label: "Manager", color: "purple", detail: "Create projects, plan sprints, and manage issues." },
    { value: "member", label: "Member", color: "blue", detail: "Work on issues and collaborate with the team." },
    { value: "viewer", label: "Viewer", color: "default", detail: "Review workspace activity and project progress." },
];

const Team = () => {
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [modalOpen, setModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            setUsers(await api.users());
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        queueMicrotask(load);
        const socket = getRealtimeSocket();
        const refresh = () => queueMicrotask(load);
        socket.on("team:updated", refresh);
        socket.on("workspace:reset", refresh);
        return () => {
            socket.off("team:updated", refresh);
            socket.off("workspace:reset", refresh);
        };
    }, [load]);

    const changeRole = async (userId, role) => {
        try {
            await api.updateUser(userId, { role });
            message.success("Member role updated");
            await load();
        } catch (error) {
            message.error(error.message);
        }
    };

    const addMember = async (values) => {
        setSaving(true);
        try {
            await api.createUser(values);
            message.success("Demo member added to the workspace");
            setModalOpen(false);
            form.resetFields();
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    const columns = [
        {
            title: "Member",
            key: "member",
            render: (_, user) => <Space><Avatar>{user.name.slice(0, 1)}</Avatar><span className={styles.memberName}><strong>{user.name}</strong><small>{user.email}</small></span></Space>,
        },
        {
            title: "Role",
            dataIndex: "role",
            key: "role",
            render: (role, user) => <Select aria-label={`Role for ${user.name}`} value={role} onChange={(value) => changeRole(user.id, value)} options={roles.map(({ value, label }) => ({ value, label }))} className={styles.roleSelect} />,
        },
        {
            title: "Access level",
            dataIndex: "role",
            key: "access",
            render: (role) => <Tag color={roles.find((item) => item.value === role)?.color}>{roles.find((item) => item.value === role)?.label}</Tag>,
        },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div><Typography.Title level={2}>Team</Typography.Title><Typography.Paragraph type="secondary">Manage demo workspace members and their access roles.</Typography.Paragraph></div>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => { form.resetFields(); form.setFieldsValue({ role: "member" }); setModalOpen(true); }}>Add member</Button>
            </div>

            <Card className={styles.card} title={<Space><TeamOutlined /> Workspace members</Space>} extra={`${users.length} members`}>
                {error ? <LoadError error={error} onRetry={load} /> : <Table rowKey="id" columns={columns} dataSource={users} loading={loading} pagination={false} scroll={{ x: 620 }} />}
            </Card>

            <div className={styles.roleGrid}>
                {roles.map((role) => <Card key={role.value} size="small" className={styles.roleCard}><Tag color={role.color}>{role.label}</Tag><Typography.Paragraph type="secondary">{role.detail}</Typography.Paragraph></Card>)}
            </div>

            <Modal title="Add demo member" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={() => form.submit()} confirmLoading={saving} okText="Add member" destroyOnHidden>
                <Typography.Paragraph type="secondary">Adds a member to this local demo workspace. No email invitation is sent.</Typography.Paragraph>
                <Form form={form} layout="vertical" onFinish={addMember} initialValues={{ role: "member" }}>
                    <Form.Item name="name" label="Name" rules={[{ required: true, min: 2, max: 80 }]}><Input maxLength={80} placeholder="Teammate name" /></Form.Item>
                    <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}><Input type="email" placeholder="name@example.com" /></Form.Item>
                    <Form.Item name="role" label="Role" rules={[{ required: true }]}><Select options={roles.map(({ value, label }) => ({ value, label }))} /></Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Team;
