import { useCallback, useEffect, useMemo, useState } from "react";
import {
    App,
    Avatar,
    Button,
    Card,
    Checkbox,
    DatePicker,
    Empty,
    Form,
    Input,
    Modal,
    Progress,
    Select,
    Space,
    Tag,
    Typography,
} from "antd";
import {
    CalendarOutlined,
    CheckOutlined,
    PlusOutlined,
    RocketOutlined,
} from "@ant-design/icons";
import {
    DndContext,
    PointerSensor,
    closestCorners,
    useDroppable,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { NavLink, useParams } from "react-router-dom";

import { api } from "../../services/api";
import { getRealtimeSocket } from "../../services/realtime";
import LoadError from "../../components/loadError";
import styles from "./styles.module.css";

const columns = [
    { id: "todo", label: "To do", color: "#8b93a1" },
    { id: "in_progress", label: "In progress", color: "#1677ff" },
    { id: "review", label: "In review", color: "#722ed1" },
    { id: "done", label: "Done", color: "#389e0d" },
];

const SortableIssue = ({ issue, people }) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: issue.id });
    const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.6 : 1 };
    const assignee = people.find((person) => person.id === issue.assignee_id);
    return (
        <Card ref={setNodeRef} size="small" className={styles.issueCard} style={style} {...attributes} {...listeners}>
            <div className={styles.issueCardTop}><Tag>{issue.issue_key}</Tag><Tag color={issue.priority === "highest" || issue.priority === "high" ? "red" : "blue"}>{issue.priority}</Tag></div>
            <NavLink to={`/issues/${issue.id}`} className={styles.issueTitle}>{issue.title}</NavLink>
            <div className={styles.issueCardBottom}>
                <Tag>{issue.type}</Tag>
                {assignee ? <Avatar size={26} title={assignee.name}>{assignee.name.slice(0, 1)}</Avatar> : <Avatar size={26}>-</Avatar>}
                <span className={styles.dragHint}>Drag to move</span>
            </div>
        </Card>
    );
};

const BoardColumn = ({ column, issues, people }) => {
    const { setNodeRef, isOver } = useDroppable({ id: column.id });
    return (
        <section ref={setNodeRef} className={`${styles.column} ${isOver ? styles.columnOver : ""}`}>
            <header className={styles.columnHeader}>
                <span><i style={{ backgroundColor: column.color }} />{column.label}</span>
                <Tag>{issues.length}</Tag>
            </header>
            <SortableContext items={issues.map((issue) => issue.id)} strategy={verticalListSortingStrategy}>
                <div className={styles.columnBody}>
                    {issues.map((issue) => <SortableIssue key={issue.id} issue={issue} people={people} />)}
                    {issues.length === 0 && <div className={styles.dropPlaceholder}>Drop an issue here</div>}
                </div>
            </SortableContext>
        </section>
    );
};

const Board = () => {
    const { projectId } = useParams();
    const { message } = App.useApp();
    const [sprintForm] = Form.useForm();
    const [project, setProject] = useState(null);
    const [sprints, setSprints] = useState([]);
    const [issues, setIssues] = useState([]);
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedSprintId, setSelectedSprintId] = useState("");
    const [sprintModalOpen, setSprintModalOpen] = useState(false);
    const [backlogModalOpen, setBacklogModalOpen] = useState(false);
    const [backlogIssues, setBacklogIssues] = useState([]);
    const [selectedBacklogIds, setSelectedBacklogIds] = useState([]);
    const [saving, setSaving] = useState(false);
    const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [projectData, sprintData, issueData, userData] = await Promise.all([
                api.projects(), api.sprints(projectId), api.issues({ projectId }), api.users(),
            ]);
            const currentProject = projectData.find((item) => item.id === projectId);
            if (!currentProject) throw new Error("Project not found. Return to the projects list and choose a project.");
            setProject(currentProject);
            setSprints(sprintData);
            setIssues(issueData);
            setPeople(userData);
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
        socket.on("sprint:created", refresh);
        socket.on("sprint:updated", refresh);
        return () => {
            socket.off("issue:created", refresh);
            socket.off("issue:updated", refresh);
            socket.off("issue:deleted", refresh);
            socket.off("sprint:created", refresh);
            socket.off("sprint:updated", refresh);
        };
    }, [load]);

    const sprint = sprints.find((item) => item.id === selectedSprintId)
        || sprints.find((item) => item.status === "active")
        || sprints.find((item) => item.status === "planned")
        || sprints[0];
    const sprintIssues = useMemo(() => issues.filter((issue) => issue.sprint_id === sprint?.id), [issues, sprint?.id]);
    const completed = sprintIssues.filter((issue) => issue.status === "done").length;
    const percent = sprintIssues.length ? Math.round((completed / sprintIssues.length) * 100) : 0;
    const groupedIssues = useMemo(() => Object.fromEntries(columns.map((column) => [
        column.id,
        sprintIssues.filter((issue) => issue.status === column.id).sort((a, b) => a.position - b.position),
    ])), [sprintIssues]);

    if (error && !project) return <LoadError error={error} onRetry={load} />;

    const openAddBacklog = async () => {
        try {
            const results = await api.issues({ projectId, sprintId: "backlog" });
            setBacklogIssues(results);
            setSelectedBacklogIds([]);
            setBacklogModalOpen(true);
        } catch (error) {
            message.error(error.message);
        }
    };

    const addSelectedToSprint = async () => {
        if (!sprint) return;
        setSaving(true);
        try {
            await Promise.all(selectedBacklogIds.map((id) => api.updateIssue(id, { sprintId: sprint.id, status: "todo" })));
            message.success(`${selectedBacklogIds.length} issues added to ${sprint.name}`);
            setBacklogModalOpen(false);
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    const createSprint = async (values) => {
        setSaving(true);
        try {
            const created = await api.createSprint(projectId, {
                ...values,
                startDate: values.dates?.[0]?.format("YYYY-MM-DD"),
                endDate: values.dates?.[1]?.format("YYYY-MM-DD"),
            });
            setSelectedSprintId(created.id);
            setSprintModalOpen(false);
            sprintForm.resetFields();
            message.success("Sprint created");
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSaving(false);
        }
    };

    const updateSprintStatus = async (status) => {
        if (!sprint) return;
        try {
            const updated = await api.updateSprint(sprint.id, { status });
            message.success(status === "active" ? `${updated.name} started` : `${updated.name} completed`);
            await load();
        } catch (error) {
            message.error(error.message);
        }
    };

    const handleDragEnd = async ({ active, over }) => {
        if (!over) return;
        const sourceIssue = sprintIssues.find((issue) => issue.id === active.id);
        const targetIssue = sprintIssues.find((issue) => issue.id === over.id);
        const nextStatus = columns.some((column) => column.id === over.id) ? over.id : targetIssue?.status;
        if (!sourceIssue || !nextStatus || sourceIssue.status === nextStatus) return;
        setIssues((current) => current.map((issue) => issue.id === sourceIssue.id ? { ...issue, status: nextStatus } : issue));
        try {
            await api.updateIssue(sourceIssue.id, { status: nextStatus });
            message.success(`${sourceIssue.issue_key} moved to ${columns.find((column) => column.id === nextStatus)?.label}`);
        } catch (error) {
            message.error(error.message);
            await load();
        }
    };

    return (
        <div className={styles.page}>
            {error && <LoadError error={error} onRetry={load} />}
            <div className={styles.heading}>
                <div>
                    <Typography.Title level={2}>{project?.name || "Sprint board"}</Typography.Title>
                    <Typography.Paragraph type="secondary">Coordinate the sprint and move issues through your workflow.</Typography.Paragraph>
                </div>
                <Space wrap>
                    <NavLink to={`/projects/${projectId}/backlog`}><Button>Open backlog</Button></NavLink>
                    <Button icon={<CalendarOutlined />} onClick={() => setSprintModalOpen(true)}>Create sprint</Button>
                </Space>
            </div>

            <Card className={styles.sprintCard} loading={loading}>
                {sprint ? <div className={styles.sprintContent}>
                    <div className={styles.sprintName}>
                        <div><Typography.Text type="secondary">SELECTED SPRINT</Typography.Text><Typography.Title level={4}>{sprint.name}</Typography.Title><Typography.Paragraph type="secondary">{sprint.goal || "Add a sprint goal to align the team."}</Typography.Paragraph></div>
                        <Tag color={sprint.status === "active" ? "processing" : sprint.status === "completed" ? "success" : "default"}>{sprint.status}</Tag>
                    </div>
                    <div className={styles.sprintControls}>
                        <Select value={sprint.id} onChange={setSelectedSprintId} className={styles.sprintSelect} options={sprints.map((item) => ({ value: item.id, label: `${item.name} · ${item.status}` }))} />
                        <Progress percent={percent} size="small" className={styles.sprintProgress} />
                        <Typography.Text type="secondary">{completed}/{sprintIssues.length} done</Typography.Text>
                        {sprint.status === "planned" && <Button type="primary" icon={<RocketOutlined />} onClick={() => updateSprintStatus("active")}>Start sprint</Button>}
                        {sprint.status === "active" && <Button icon={<CheckOutlined />} onClick={() => updateSprintStatus("completed")}>Complete sprint</Button>}
                        <Button icon={<PlusOutlined />} disabled={!sprint || sprint.status === "completed"} onClick={openAddBacklog}>Add from backlog</Button>
                    </div>
                </div> : <Empty description="Create a sprint to start planning" />}
            </Card>

            {sprint ? <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
                <div className={styles.board}>
                    {columns.map((column) => <BoardColumn key={column.id} column={column} issues={groupedIssues[column.id] || []} people={people} />)}
                </div>
            </DndContext> : null}

            <Modal title="Create sprint" open={sprintModalOpen} onCancel={() => setSprintModalOpen(false)} onOk={() => sprintForm.submit()} confirmLoading={saving} okText="Create sprint" destroyOnHidden>
                <Form form={sprintForm} layout="vertical" onFinish={createSprint}>
                    <Form.Item name="name" label="Sprint name" rules={[{ required: true, min: 2, max: 80 }]}><Input placeholder="e.g. Sprint 14" maxLength={80} /></Form.Item>
                    <Form.Item name="goal" label="Sprint goal" rules={[{ max: 500 }]}><Input.TextArea rows={3} maxLength={500} showCount placeholder="What outcome should the team deliver?" /></Form.Item>
                    <Form.Item name="dates" label="Sprint dates"><DatePicker.RangePicker className={styles.datePicker} /></Form.Item>
                </Form>
            </Modal>

            <Modal title={`Add issues to ${sprint?.name || "sprint"}`} open={backlogModalOpen} onCancel={() => setBacklogModalOpen(false)} onOk={addSelectedToSprint} okText={`Add ${selectedBacklogIds.length} issues`} confirmLoading={saving} okButtonProps={{ disabled: selectedBacklogIds.length === 0 }}>
                {backlogIssues.length ? <Checkbox.Group value={selectedBacklogIds} onChange={setSelectedBacklogIds} className={styles.backlogChoices}>
                    {backlogIssues.map((issue) => <Checkbox key={issue.id} value={issue.id}><span><strong>{issue.issue_key}</strong> {issue.title}</span></Checkbox>)}
                </Checkbox.Group> : <Empty description="The project backlog is empty" />}
            </Modal>
        </div>
    );
};

export default Board;
