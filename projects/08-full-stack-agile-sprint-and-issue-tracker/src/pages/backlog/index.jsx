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
    Select,
    Space,
    Table,
    Tag,
    Typography,
} from "antd";
import {
    DeleteOutlined,
    EditOutlined,
    PlusOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { NavLink, useParams } from "react-router-dom";

import { api } from "../../services/api";
import { getRealtimeSocket } from "../../services/realtime";
import LoadError from "../../components/loadError";
import styles from "./styles.module.css";

const statusLabel = { backlog: "Backlog", todo: "To do", in_progress: "In progress", review: "Review", done: "Done" };
const statusColor = { backlog: "default", todo: "blue", in_progress: "processing", review: "purple", done: "success" };
const priorityColor = { lowest: "default", low: "cyan", medium: "blue", high: "orange", highest: "red" };
const statusOptions = Object.entries(statusLabel).map(([value, label]) => ({ value, label }));
const typeOptions = ["epic", "story", "task", "bug", "spike"].map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }));
const priorityOptions = Object.keys(priorityColor).map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }));

const Backlog = () => {
    const { projectId } = useParams();
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [project, setProject] = useState(null);
    const [issues, setIssues] = useState([]);
    const [sprints, setSprints] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [selectedKeys, setSelectedKeys] = useState([]);
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [projectData, issueData, sprintData, userData] = await Promise.all([
                api.projects(), api.issues({ projectId }), api.sprints(projectId), api.users(),
            ]);
            const currentProject = projectData.find((item) => item.id === projectId);
            if (!currentProject) throw new Error("Project not found. Return to the projects list and choose a project.");
            setProject(currentProject);
            setIssues(issueData);
            setSprints(sprintData);
            setUsers(userData);
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, [projectId]);

    useEffect(() => {
        queueMicrotask(load);
        const socket = getRealtimeSocket();
        const refresh = () => queueMicrotask(load);
        socket.on("issue:created", refresh);
        socket.on("issue:updated", refresh);
        socket.on("issue:deleted", refresh);
        return () => {
            socket.off("issue:created", refresh);
            socket.off("issue:updated", refresh);
            socket.off("issue:deleted", refresh);
        };
    }, [load]);

    const filteredIssues = useMemo(() => issues.filter((issue) => {
        const text = `${issue.issue_key} ${issue.title} ${issue.assignee_name || ""}`.toLowerCase();
        return text.includes(query.toLowerCase())
            && (statusFilter === "all" || issue.status === statusFilter)
            && (typeFilter === "all" || issue.type === typeFilter);
    }), [issues, query, statusFilter, typeFilter]);

    const openCreate = () => {
        setEditing(null);
        form.resetFields();
        form.setFieldsValue({ type: "task", priority: "medium", status: "backlog" });
        setModalOpen(true);
    };

    const openEdit = (issue) => {
        setEditing(issue);
        form.setFieldsValue({
            title: issue.title,
            description: issue.description,
            type: issue.type,
            priority: issue.priority,
            status: issue.status,
            assigneeId: issue.assignee_id || undefined,
            storyPoints: issue.story_points,
            sprintId: issue.sprint_id || undefined,
        });
        setModalOpen(true);
    };

    const saveIssue = async (values) => {
        setSaving(true);
        try {
            const normalized = {
                ...values,
                projectId,
                assigneeId: values.assigneeId || null,
                sprintId: values.sprintId || null,
                storyPoints: values.storyPoints ?? null,
            };
            if (editing) {
                await api.updateIssue(editing.id, normalized);
                message.success(`${editing.issue_key} updated`);
            } else {
                const created = await api.createIssue(normalized);
                message.success(`${created.issue_key} created`);
            }
            setModalOpen(false);
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    const deleteIssue = async (issue) => {
        try {
            await api.deleteIssue(issue.id);
            setSelectedKeys((keys) => keys.filter((key) => key !== issue.id));
            message.success(`${issue.issue_key} deleted`);
            await load();
        } catch (error) {
            message.error(error.message);
        }
    };

    const updateSelected = async (status) => {
        try {
            await Promise.all(selectedKeys.map((id) => api.updateIssue(id, { status })));
            message.success(`${selectedKeys.length} issues updated`);
            setSelectedKeys([]);
            await load();
        } catch (error) {
            message.error(error.message);
        }
    };

    const columns = [
        {
            title: "Issue",
            key: "issue",
            render: (_, issue) => (
                <div className={styles.issueCell}>
                    <Typography.Text type="secondary">{issue.issue_key}</Typography.Text>
                    <NavLink to={`/issues/${issue.id}`}><strong>{issue.title}</strong></NavLink>
                </div>
            ),
        },
        { title: "Type", dataIndex: "type", key: "type", render: (type) => <Tag>{type[0].toUpperCase() + type.slice(1)}</Tag> },
        { title: "Priority", dataIndex: "priority", key: "priority", render: (priority) => <Tag color={priorityColor[priority]}>{priority[0].toUpperCase() + priority.slice(1)}</Tag> },
        {
            title: "Assignee",
            dataIndex: "assignee_name",
            key: "assignee",
            render: (name) => name ? <Space><Avatar size={25}>{name.slice(0, 1)}</Avatar>{name}</Space> : <Typography.Text type="secondary">Unassigned</Typography.Text>,
        },
        { title: "Sprint", dataIndex: "sprint_id", key: "sprint", render: (id) => sprints.find((sprint) => sprint.id === id)?.name || <Typography.Text type="secondary">Backlog</Typography.Text> },
        { title: "Status", dataIndex: "status", key: "status", render: (value) => <Tag color={statusColor[value]}>{statusLabel[value]}</Tag> },
        {
            title: "Actions",
            key: "actions",
            align: "right",
            render: (_, issue) => <Space>
                <Button type="text" size="small" icon={<EditOutlined />} aria-label={`Edit ${issue.issue_key}`} onClick={() => openEdit(issue)} />
                <Popconfirm title={`Delete ${issue.issue_key}?`} description="This will also remove its comments and activity links." onConfirm={() => deleteIssue(issue)}>
                    <Button type="text" size="small" danger icon={<DeleteOutlined />} aria-label={`Delete ${issue.issue_key}`} />
                </Popconfirm>
            </Space>,
        },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div>
                    <Typography.Title level={2}>{project?.name || "Project backlog"}</Typography.Title>
                    <Typography.Paragraph type="secondary">Prioritize the work and decide what belongs in a sprint.</Typography.Paragraph>
                </div>
                <Space wrap>
                    <NavLink to={`/projects/${projectId}/board`}><Button>Open sprint board</Button></NavLink>
                    <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>Create issue</Button>
                </Space>
            </div>

            <Card className={styles.card}>
                <div className={styles.toolbar}>
                    <Input allowClear prefix={<SearchOutlined />} placeholder="Search issues..." value={query} onChange={(event) => setQuery(event.target.value)} className={styles.search} />
                    <Select value={statusFilter} onChange={setStatusFilter} className={styles.filter} options={[{ value: "all", label: "All statuses" }, ...statusOptions]} />
                    <Select value={typeFilter} onChange={setTypeFilter} className={styles.filter} options={[{ value: "all", label: "All types" }, ...typeOptions]} />
                    {selectedKeys.length > 0 && <Select placeholder="Update selected" className={styles.bulkAction} onChange={updateSelected} options={statusOptions} />}
                </div>
                {error ? <LoadError error={error} onRetry={load} /> : <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={filteredIssues}
                    loading={loading}
                    rowSelection={{ selectedRowKeys: selectedKeys, onChange: setSelectedKeys }}
                    pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `${total} issues` }}
                    scroll={{ x: 900 }}
                    locale={{ emptyText: <Empty description="No issues match these filters" /> }}
                />}
            </Card>

            <Modal
                title={editing ? `Edit ${editing.issue_key}` : "Create issue"}
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                onOk={() => form.submit()}
                okText={editing ? "Save changes" : "Create issue"}
                confirmLoading={saving}
                width={620}
                destroyOnHidden
            >
                <Form form={form} layout="vertical" onFinish={saveIssue} preserve={false}>
                    <Form.Item name="title" label="Summary" rules={[{ required: true, message: "Add a short issue summary" }, { min: 3, max: 180 }]}>
                        <Input maxLength={180} placeholder="What needs to be done?" />
                    </Form.Item>
                    <Form.Item name="description" label="Description" rules={[{ max: 10000 }]}>
                        <Input.TextArea rows={4} maxLength={10000} showCount placeholder="Add context, acceptance criteria, or reproduction steps" />
                    </Form.Item>
                    <div className={styles.formGrid}>
                        <Form.Item name="type" label="Issue type" rules={[{ required: true }]}><Select options={typeOptions} /></Form.Item>
                        <Form.Item name="priority" label="Priority" rules={[{ required: true }]}><Select options={priorityOptions} /></Form.Item>
                        <Form.Item name="status" label="Status" rules={[{ required: true }]}><Select options={statusOptions} /></Form.Item>
                        <Form.Item name="assigneeId" label="Assignee"><Select allowClear placeholder="Unassigned" options={users.map((user) => ({ value: user.id, label: user.name }))} /></Form.Item>
                        <Form.Item name="storyPoints" label="Story points"><Select allowClear placeholder="Estimate" options={[0.5, 1, 2, 3, 5, 8, 13].map((value) => ({ value, label: value }))} /></Form.Item>
                        <Form.Item name="sprintId" label="Sprint"><Select allowClear placeholder="Keep in backlog" options={sprints.map((sprint) => ({ value: sprint.id, label: `${sprint.name} · ${sprint.status}` }))} /></Form.Item>
                    </div>
                </Form>
            </Modal>
        </div>
    );
};

export default Backlog;
