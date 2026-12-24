import { useCallback, useEffect, useMemo, useState } from "react";
import {
    App,
    Avatar,
    Button,
    Card,
    Descriptions,
    Divider,
    Empty,
    Input,
    Mentions,
    Select,
    Space,
    Spin,
    Tag,
    Timeline,
    Typography,
} from "antd";
import {
    ArrowLeftOutlined,
    CalendarOutlined,
    SendOutlined,
} from "@ant-design/icons";
import { NavLink, useParams } from "react-router-dom";

import { api } from "../../services/api";
import { getRealtimeSocket } from "../../services/realtime";
import LoadError from "../../components/loadError";
import styles from "./styles.module.css";

const statusOptions = [
    { value: "backlog", label: "Backlog" },
    { value: "todo", label: "To do" },
    { value: "in_progress", label: "In progress" },
    { value: "review", label: "In review" },
    { value: "done", label: "Done" },
];
const priorityOptions = ["lowest", "low", "medium", "high", "highest"].map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }));

const IssueDetails = () => {
    const { issueId } = useParams();
    const { message } = App.useApp();
    const [issue, setIssue] = useState(null);
    const [comments, setComments] = useState([]);
    const [activity, setActivity] = useState([]);
    const [users, setUsers] = useState([]);
    const [draft, setDraft] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [savingComment, setSavingComment] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const [issueData, commentData, activityData, userData] = await Promise.all([
                api.issue(issueId), api.comments(issueId), api.issueActivity(issueId), api.users(),
            ]);
            setIssue(issueData);
            setComments(commentData);
            setActivity(activityData);
            setUsers(userData);
            setError("");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, [issueId]);

    useEffect(() => {
        queueMicrotask(load);
        const socket = getRealtimeSocket();
        const refresh = () => queueMicrotask(load);
        const refreshComment = (event) => {
            if (event.issueId === issueId) refresh();
        };
        socket.on("issue:updated", refresh);
        socket.on("comment:created", refreshComment);
        return () => {
            socket.off("issue:updated", refresh);
            socket.off("comment:created", refreshComment);
        };
    }, [issueId, load]);

    const mentionOptions = useMemo(() => users.map((user) => ({
        value: user.name.toLowerCase().replace(/[^a-z0-9]+/g, ""),
        label: <span><Avatar size={20}>{user.name.slice(0, 1)}</Avatar> {user.name}</span>,
    })), [users]);

    const updateField = async (field, value) => {
        try {
            const updated = await api.updateIssue(issue.id, { [field]: value });
            setIssue(updated);
            message.success("Issue updated");
        } catch (error) {
            message.error(error.message);
        }
    };

    const addComment = async () => {
        const body = draft.trim();
        if (!body) return;
        setSavingComment(true);
        try {
            await api.createComment(issue.id, { body, authorId: "usr-ashish" });
            setDraft("");
            message.success("Comment added");
            await load();
        } catch (error) {
            message.error(error.message);
        } finally {
            setSavingComment(false);
        }
    };

    if (loading) return <div className={styles.loading}><Spin size="large" /></div>;
    if (error) return <LoadError error={error} onRetry={load} />;
    if (!issue) return <Empty description="Issue not found" />;

    return (
        <div className={styles.page}>
            <div className={styles.backLink}>
                <NavLink to={`/projects/${issue.project_id}/backlog`}><Button type="text" icon={<ArrowLeftOutlined />}>Back to backlog</Button></NavLink>
            </div>
            <div className={styles.issueHeader}>
                <div>
                    <Space wrap><Tag>{issue.issue_key}</Tag><Tag>{issue.type}</Tag><Tag color={issue.priority === "high" || issue.priority === "highest" ? "red" : "blue"}>{issue.priority}</Tag></Space>
                    <Typography.Title level={2}>{issue.title}</Typography.Title>
                    <Typography.Text type="secondary">Opened in {issue.project_key || issue.project_id}</Typography.Text>
                </div>
                <Select aria-label="Issue status" value={issue.status} options={statusOptions} onChange={(value) => updateField("status", value)} className={styles.statusSelect} />
            </div>

            <div className={styles.layout}>
                <div className={styles.primary}>
                    <Card title="Description" className={styles.card}>
                        {issue.description ? <Typography.Paragraph className={styles.description}>{issue.description}</Typography.Paragraph> : <Typography.Text type="secondary">No description has been added.</Typography.Text>}
                    </Card>

                    <Card title={`Comments (${comments.length})`} className={styles.card}>
                        {comments.length ? <div className={styles.comments}>
                            {comments.map((comment) => (
                                <article key={comment.id} className={styles.comment}>
                                    <Avatar size={34}>{comment.author_name?.slice(0, 1) || "A"}</Avatar>
                                    <div><header><strong>{comment.author_name || "Teammate"}</strong><time>{new Date(`${comment.created_at.replace(" ", "T")}Z`).toLocaleString()}</time></header><p>{comment.body}</p></div>
                                </article>
                            ))}
                        </div> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No comments yet" />}
                        <Divider />
                        <Mentions
                            value={draft}
                            onChange={setDraft}
                            options={mentionOptions}
                            rows={3}
                            placeholder="Write a comment. Type @ to mention a teammate."
                            maxLength={5000}
                        />
                        <div className={styles.commentActions}><Typography.Text type="secondary">Use @name to notify a teammate</Typography.Text><Button type="primary" icon={<SendOutlined />} loading={savingComment} disabled={!draft.trim()} onClick={addComment}>Comment</Button></div>
                    </Card>
                </div>

                <aside className={styles.sidebar}>
                    <Card title="Details" className={styles.card}>
                        <Descriptions column={1} size="small" colon={false}>
                            <Descriptions.Item label="Assignee">
                                <Select allowClear placeholder="Unassigned" value={issue.assignee_id || undefined} options={users.map((user) => ({ value: user.id, label: user.name }))} onChange={(value) => updateField("assigneeId", value || null)} className={styles.fullWidth} />
                            </Descriptions.Item>
                            <Descriptions.Item label="Priority">
                                <Select value={issue.priority} options={priorityOptions} onChange={(value) => updateField("priority", value)} className={styles.fullWidth} />
                            </Descriptions.Item>
                            <Descriptions.Item label="Story points"><Typography.Text>{issue.story_points ?? "Not estimated"}</Typography.Text></Descriptions.Item>
                            <Descriptions.Item label="Due date">
                                <Input type="date" prefix={<CalendarOutlined />} value={issue.due_date || ""} onChange={(event) => updateField("dueDate", event.target.value || null)} />
                            </Descriptions.Item>
                            <Descriptions.Item label="Created"><Typography.Text type="secondary">{new Date(`${issue.created_at.replace(" ", "T")}Z`).toLocaleDateString()}</Typography.Text></Descriptions.Item>
                        </Descriptions>
                    </Card>
                    <Card title="Activity" className={styles.card}>
                        {activity.length ? <Timeline items={activity.map((event) => ({
                            color: event.event_type === "issue.created" ? "green" : "blue",
                            children: <div className={styles.activity}><strong>{event.actor_name || "Teammate"}</strong><span>{event.summary}</span><small>{new Date(`${event.created_at.replace(" ", "T")}Z`).toLocaleString()}</small></div>,
                        }))} /> : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No activity recorded" />}
                    </Card>
                </aside>
            </div>
        </div>
    );
};

export default IssueDetails;
