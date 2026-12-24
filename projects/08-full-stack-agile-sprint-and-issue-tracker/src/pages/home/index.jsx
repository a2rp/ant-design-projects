import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    App,
    Avatar,
    Button,
    Card,
    Col,
    Empty,
    List,
    Progress,
    Row,
    Skeleton,
    Space,
    Statistic,
    Tag,
    Typography,
} from "antd";
import {
    ArrowRightOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    FolderOpenOutlined,
    PlusOutlined,
    ThunderboltOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";

import { api } from "../../services/api";
import { getRealtimeSocket } from "../../services/realtime";
import { config } from "../../config";
import styles from "./styles.module.css";

const statusColor = {
    backlog: "default",
    todo: "blue",
    in_progress: "processing",
    review: "purple",
    done: "success",
};
const statusLabel = {
    backlog: "Backlog",
    todo: "To do",
    in_progress: "In progress",
    review: "In review",
    done: "Done",
};

const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
};

const Dashboard = () => {
    const { message } = App.useApp();
    const [data, setData] = useState(null);
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const hasLoaded = useRef(false);

    const load = useCallback(async () => {
        try {
            const [workspace, allIssues] = await Promise.all([api.bootstrap(), api.issues()]);
            setData(workspace);
            setIssues(allIssues);
            setError("");
            hasLoaded.current = true;
        } catch (loadError) {
            setError(loadError.message);
            if (!hasLoaded.current) message.error(loadError.message);
        } finally {
            setLoading(false);
        }
    }, [message]);

    useEffect(() => {
        const refresh = () => queueMicrotask(load);
        refresh();
        const socket = getRealtimeSocket();
        socket.on("issue:created", refresh);
        socket.on("issue:updated", refresh);
        socket.on("issue:deleted", refresh);
        socket.on("sprint:updated", refresh);
        return () => {
            socket.off("issue:created", refresh);
            socket.off("issue:updated", refresh);
            socket.off("issue:deleted", refresh);
            socket.off("sprint:updated", refresh);
        };
    }, [load]);

    const activeProject = useMemo(
        () => data?.projects.find((project) => project.id === data.activeSprint?.project_id),
        [data],
    );
    const activeSprintIssues = useMemo(
        () => issues.filter((issue) => issue.sprint_id === data?.activeSprint?.id),
        [data?.activeSprint?.id, issues],
    );
    const completedIssues = activeSprintIssues.filter((issue) => issue.status === "done").length;
    const openIssues = issues.filter((issue) => issue.status !== "done").length;
    const assignedToMe = issues.filter((issue) => issue.assignee_id === "usr-ashish" && issue.status !== "done").slice(0, 5);

    if (loading && !data) {
        return (
            <div className={styles.loading}>
                <Skeleton active paragraph={{ rows: 7 }} />
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.welcome}>
                <div>
                    <Typography.Title level={2}>{greeting()}, Ashish</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Here’s what’s moving across {data?.workspace.name} today.
                    </Typography.Paragraph>
                </div>
                <Space wrap>
                    <NavLink to="/projects">
                        <Button icon={<FolderOpenOutlined />}>View projects</Button>
                    </NavLink>
                    <NavLink to="/projects/prj-taskflow/backlog">
                        <Button type="primary" icon={<PlusOutlined />}>Create issue</Button>
                    </NavLink>
                </Space>
            </div>

            {error && <Typography.Text type="danger" role="alert">{error}</Typography.Text>}

            <Row gutter={[16, 16]} className={styles.stats}>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic title="Open issues" value={openIssues} prefix={<ThunderboltOutlined />} />
                        <Typography.Text type="secondary">Across all projects</Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic title="Active projects" value={data?.projects.filter((project) => project.status === "active").length || 0} prefix={<FolderOpenOutlined />} />
                        <Typography.Text type="secondary">Moving work forward</Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic title="Sprint completed" value={activeSprintIssues.length ? Math.round((completedIssues / activeSprintIssues.length) * 100) : 0} suffix="%" prefix={<CheckCircleOutlined />} />
                        <Typography.Text type="secondary">{completedIssues} of {activeSprintIssues.length} sprint issues done</Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic title="Assigned to you" value={assignedToMe.length} prefix={<ClockCircleOutlined />} />
                        <Typography.Text type="secondary">Issues to keep an eye on</Typography.Text>
                    </Card>
                </Col>
            </Row>

            <Row gutter={[18, 18]}>
                <Col xs={24} xl={15}>
                    <Card
                        title="Projects"
                        extra={<NavLink to="/projects">All projects <ArrowRightOutlined /></NavLink>}
                        className={styles.panel}
                    >
                        <Row gutter={[12, 12]}>
                            {data?.projects.map((project) => {
                                const percentage = project.issue_count
                                    ? Math.round((project.completed_count / project.issue_count) * 100)
                                    : 0;
                                return (
                                    <Col key={project.id} xs={24} md={12}>
                                        <NavLink to={`/projects/${project.id}/board`} className={styles.projectCard}>
                                            <span className={styles.projectIcon} style={{ background: project.color }}>
                                                {project.key.slice(0, 1)}
                                            </span>
                                            <span className={styles.projectInfo}>
                                                <strong>{project.name}</strong>
                                                <small>{project.key} · {project.issue_count} issues</small>
                                            </span>
                                            <Tag color={project.status === "active" ? "success" : "default"}>{project.status}</Tag>
                                            <Progress percent={percentage} size="small" showInfo={false} />
                                        </NavLink>
                                    </Col>
                                );
                            })}
                        </Row>
                    </Card>
                </Col>

                <Col xs={24} xl={9}>
                    <Card
                        title="Current sprint"
                        extra={activeProject && <NavLink to={`/projects/${activeProject.id}/board`}>Open board</NavLink>}
                        className={styles.panel}
                    >
                        {data?.activeSprint ? (
                            <div className={styles.sprintSummary}>
                                <div>
                                    <Typography.Title level={4}>{data.activeSprint.name}</Typography.Title>
                                    <Typography.Paragraph type="secondary">{data.activeSprint.goal}</Typography.Paragraph>
                                </div>
                                <Progress type="circle" percent={activeSprintIssues.length ? Math.round((completedIssues / activeSprintIssues.length) * 100) : 0} size={78} />
                                <Space className={styles.sprintDates}>
                                    <Tag color="processing">Active</Tag>
                                    <Typography.Text type="secondary">Ends {new Date(`${data.activeSprint.end_date}T00:00:00`).toLocaleDateString()}</Typography.Text>
                                </Space>
                            </div>
                        ) : <Empty description="No active sprint" />}
                    </Card>
                </Col>

                <Col xs={24} lg={14}>
                    <Card title="Assigned to you" className={styles.panel}>
                        <List
                            dataSource={assignedToMe}
                            locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="You’re all caught up" /> }}
                            renderItem={(issue) => (
                                <List.Item>
                                    <NavLink to={`/issues/${issue.id}`} className={styles.issueLink}>
                                        <span><Typography.Text type="secondary">{issue.issue_key}</Typography.Text><strong>{issue.title}</strong></span>
                                        <Tag color={statusColor[issue.status]}>{statusLabel[issue.status]}</Tag>
                                    </NavLink>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>

                <Col xs={24} lg={10}>
                    <Card title="Recent activity" className={styles.panel}>
                        <List
                            dataSource={data?.activity || []}
                            locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No recent updates" /> }}
                            renderItem={(activity) => (
                                <List.Item className={styles.activityItem}>
                                    <Avatar size={34} src={config.assets.logo}>{activity.actor_name?.slice(0, 1)}</Avatar>
                                    <div><strong>{activity.actor_name || "A teammate"}</strong><span>{activity.summary}</span><small>{new Date(`${activity.created_at.replace(" ", "T")}Z`).toLocaleString()}</small></div>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
