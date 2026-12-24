import { useCallback, useEffect, useMemo, useState } from "react";
import {
    App,
    Avatar,
    Button,
    Card,
    Empty,
    Form,
    Input,
    Modal,
    Popconfirm,
    Progress,
    Select,
    Space,
    Table,
    Tag,
    Typography,
} from "antd";
import {
    ArrowRightOutlined,
    EditOutlined,
    FolderOpenOutlined,
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";

import { api } from "../../services/api";
import LoadError from "../../components/loadError";
import styles from "./styles.module.css";

const projectStatusColor = {
    active: "success",
    planned: "processing",
    completed: "blue",
    archived: "default",
};

const Projects = () => {
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [modalOpen, setModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [editing, setEditing] = useState(null);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [projectData, userData] = await Promise.all([api.projects(), api.users()]);
            setProjects(projectData);
            setUsers(userData);
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        queueMicrotask(load);
    }, [load]);

    const filteredProjects = useMemo(() => projects.filter((project) => {
        const matchesQuery = `${project.name} ${project.key} ${project.description}`.toLowerCase().includes(query.toLowerCase());
        return matchesQuery && (status === "all" || project.status === status);
    }), [projects, query, status]);

    const openCreate = () => {
        setEditing(null);
        form.resetFields();
        form.setFieldsValue({ status: "active", color: "#2563eb" });
        setModalOpen(true);
    };

    const openEdit = (project) => {
        setEditing(project);
        form.setFieldsValue({
            name: project.name,
            key: project.key,
            description: project.description,
            leadId: project.lead_id,
            status: project.status,
        });
        setModalOpen(true);
    };

    const handleSave = async (values) => {
        setSaving(true);
        try {
            if (editing) {
                const updates = { ...values };
                delete updates.key;
                await api.updateProject(editing.id, updates);
                message.success("Project updated");
            } else {
                await api.createProject(values);
                message.success("Project created");
            }
            setModalOpen(false);
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    const archiveProject = async (project) => {
        try {
            await api.updateProject(project.id, { status: "archived" });
            message.success(`${project.name} archived`);
            await load();
        } catch (error) {
            message.error(error.message);
        }
    };

    const columns = [
        {
            title: "Project",
            dataIndex: "name",
            key: "name",
            render: (_, project) => (
                <div className={styles.projectCell}>
                    <span className={styles.projectIcon} style={{ backgroundColor: project.color }}>{project.key.slice(0, 1)}</span>
                    <span><strong>{project.name}</strong><small>{project.key} · {project.description}</small></span>
                </div>
            ),
        },
        {
            title: "Lead",
            dataIndex: "lead_name",
            key: "lead",
            render: (name) => name ? <Space><Avatar size={26}>{name.slice(0, 1)}</Avatar>{name}</Space> : <Typography.Text type="secondary">Unassigned</Typography.Text>,
        },
        {
            title: "Progress",
            key: "progress",
            width: 170,
            render: (_, project) => {
                const percent = project.issue_count ? Math.round((project.completed_count / project.issue_count) * 100) : 0;
                return <div className={styles.progressCell}><Progress percent={percent} size="small" /><small>{project.completed_count} of {project.issue_count} issues</small></div>;
            },
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (value) => <Tag color={projectStatusColor[value]}>{value[0].toUpperCase() + value.slice(1)}</Tag>,
        },
        {
            title: "Actions",
            key: "actions",
            align: "right",
            render: (_, project) => (
                <Space>
                    <NavLink to={`/projects/${project.id}/backlog`}><Button type="text" size="small">Backlog</Button></NavLink>
                    <NavLink to={`/projects/${project.id}/board`}><Button type="text" size="small" icon={<ArrowRightOutlined />}>Board</Button></NavLink>
                    <Button type="text" size="small" icon={<EditOutlined />} aria-label={`Edit ${project.name}`} onClick={() => openEdit(project)} />
                    {project.status !== "archived" && (
                        <Popconfirm title="Archive this project?" description="You can restore it later from the status filter." onConfirm={() => archiveProject(project)}>
                            <Button type="text" size="small" danger icon={<FolderOpenOutlined />} aria-label={`Archive ${project.name}`} />
                        </Popconfirm>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div>
                    <Typography.Title level={2}>Projects</Typography.Title>
                    <Typography.Paragraph type="secondary">Plan work, track progress, and open a project backlog or sprint board.</Typography.Paragraph>
                </div>
                <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Create project</Button>
            </div>

            <Card className={styles.card}>
                <div className={styles.toolbar}>
                    <Input allowClear prefix={<SearchOutlined />} placeholder="Search projects..." value={query} onChange={(event) => setQuery(event.target.value)} className={styles.search} />
                    <Select value={status} onChange={setStatus} className={styles.statusFilter} options={[
                        { value: "all", label: "All statuses" },
                        { value: "active", label: "Active" },
                        { value: "planned", label: "Planned" },
                        { value: "completed", label: "Completed" },
                        { value: "archived", label: "Archived" },
                    ]} />
                </div>
                {error ? <LoadError error={error} onRetry={load} /> : <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredProjects}
                    loading={loading}
                    pagination={{ pageSize: 8, showSizeChanger: true, showTotal: (total) => `${total} projects` }}
                    scroll={{ x: 860 }}
                    locale={{ emptyText: <Empty description={query || status !== "all" ? "No projects match these filters" : "Create your first project"} /> }}
                />}
            </Card>

            <Modal
                title={editing ? "Edit project" : "Create project"}
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                onOk={() => form.submit()}
                okText={editing ? "Save changes" : "Create project"}
                confirmLoading={saving}
                destroyOnHidden
            >
                <Form form={form} layout="vertical" onFinish={handleSave} preserve={false}>
                    <Form.Item name="name" label="Project name" rules={[{ required: true, message: "Enter a project name" }, { min: 2, max: 80 }]}>
                        <Input placeholder="e.g. Mobile Companion" maxLength={80} />
                    </Form.Item>
                    <Form.Item name="key" label="Project key" rules={[
                        { required: true, message: "Enter a short project key" },
                        { pattern: /^[A-Za-z][A-Za-z0-9]{1,7}$/, message: "Use 2–8 letters or numbers, starting with a letter" },
                    ]}>
                        <Input placeholder="e.g. MOB" maxLength={8} disabled={Boolean(editing)} onChange={(event) => form.setFieldValue("key", event.target.value.toUpperCase())} />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ max: 1000 }]}>
                        <Input.TextArea rows={3} maxLength={1000} showCount placeholder="What is this project for?" />
                    </Form.Item>
                    <Form.Item name="leadId" label="Project lead">
                        <Select allowClear placeholder="Choose a project lead" options={users.map((user) => ({ value: user.id, label: user.name }))} />
                    </Form.Item>
                    {editing && <Form.Item name="status" label="Status"><Select options={[
                        { value: "active", label: "Active" }, { value: "planned", label: "Planned" },
                        { value: "completed", label: "Completed" }, { value: "archived", label: "Archived" },
                    ]} /></Form.Item>}
                </Form>
            </Modal>
        </div>
    );
};

export default Projects;
