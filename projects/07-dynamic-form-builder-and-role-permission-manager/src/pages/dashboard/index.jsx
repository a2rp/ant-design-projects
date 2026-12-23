import { useMemo } from "react";
import { NavLink } from "react-router-dom";
import {
    ArrowRightOutlined,
    FileDoneOutlined,
    SafetyCertificateOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import {
    Card,
    Col,
    Empty,
    List,
    Progress,
    Row,
    Statistic,
    Table,
    Tag,
    Typography,
} from "antd";

import { useAppData } from "../../context/appDataContext";
import { formatDate, formatRelativeTime } from "../../utils/formatters";
import styles from "./styles.module.css";

const Dashboard = () => {
    const { forms, roles, permissionGroups, activity } = useAppData();
    const publishedCount = forms.filter((form) => form.status === "Published").length;
    const permissionCount = permissionGroups.reduce(
        (total, group) => total + group.children.length,
        0,
    );
    const assignedCount = new Set(
        roles.flatMap((role) => role.permissions),
    ).size;

    const recentForms = useMemo(
        () =>
            [...forms]
                .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
                .slice(0, 5),
        [forms],
    );

    const columns = [
        {
            title: "Form",
            dataIndex: "name",
            key: "name",
            render: (name, record) => (
                <div className={styles.formCell}>
                    <NavLink to={`/forms/${record.id}`}>{name}</NavLink>
                    <Typography.Text type="secondary">
                        {record.category}
                    </Typography.Text>
                </div>
            ),
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status) => (
                <Tag color={status === "Published" ? "green" : "default"}>
                    {status}
                </Tag>
            ),
        },
        {
            title: "Fields",
            key: "fields",
            responsive: ["sm"],
            render: (_, record) => record.fields.length,
        },
        {
            title: "Updated",
            dataIndex: "updatedAt",
            key: "updatedAt",
            responsive: ["md"],
            render: formatDate,
        },
    ];

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>Overview</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        A quick view of your forms and role-based access.
                    </Typography.Paragraph>
                </div>
                <NavLink
                    to="/forms/new"
                    className={`ant-btn ant-btn-primary ${styles.createButton}`}
                >
                    <FileDoneOutlined />
                    Create a form
                </NavLink>
            </div>

            <Row gutter={[16, 16]} className={styles.stats}>
                <Col xs={12} xl={6}>
                    <Card>
                        <Statistic
                            title="Form templates"
                            value={forms.length}
                            prefix={<FileDoneOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} xl={6}>
                    <Card>
                        <Statistic
                            title="Published forms"
                            value={publishedCount}
                            valueStyle={{ color: "#389e0d" }}
                        />
                    </Card>
                </Col>
                <Col xs={12} xl={6}>
                    <Card>
                        <Statistic
                            title="Workspace roles"
                            value={roles.length}
                            prefix={<TeamOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={12} xl={6}>
                    <Card>
                        <Statistic
                            title="Permissions assigned"
                            value={assignedCount}
                            suffix={`/ ${permissionCount}`}
                            prefix={<SafetyCertificateOutlined />}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={[16, 16]}>
                <Col xs={24} xl={16}>
                    <Card
                        title="Recently updated forms"
                        extra={
                            <NavLink to="/forms" className={styles.cardLink}>
                                View all <ArrowRightOutlined />
                            </NavLink>
                        }
                    >
                        <Table
                            rowKey="id"
                            columns={columns}
                            dataSource={recentForms}
                            pagination={false}
                            locale={{ emptyText: <Empty description="No forms yet" /> }}
                            scroll={{ x: 520 }}
                        />
                    </Card>
                </Col>

                <Col xs={24} xl={8}>
                    <Card title="Role access coverage" className={styles.roleCard}>
                        <List
                            dataSource={roles.slice(0, 4)}
                            renderItem={(role) => {
                                const percent = permissionCount
                                    ? Math.round(
                                          (role.permissions.length / permissionCount) * 100,
                                      )
                                    : 0;

                                return (
                                    <List.Item>
                                        <div className={styles.roleLine}>
                                            <div className={styles.roleInfo}>
                                                <NavLink to={`/roles/${role.id}`}>
                                                    {role.name}
                                                </NavLink>
                                                <Typography.Text type="secondary">
                                                    {role.members.length} members
                                                </Typography.Text>
                                            </div>
                                            <Progress
                                                type="circle"
                                                size={38}
                                                percent={percent}
                                                format={(value) => `${value}%`}
                                            />
                                        </div>
                                    </List.Item>
                                );
                            }}
                        />
                        <NavLink
                            to="/roles"
                            className={`ant-btn ${styles.manageButton}`}
                        >
                            <TeamOutlined />
                            Manage roles
                        </NavLink>
                    </Card>
                </Col>

                <Col xs={24}>
                    <Card title="Recent activity">
                        <List
                            className={styles.activityList}
                            dataSource={activity.slice(0, 5)}
                            locale={{ emptyText: <Empty description="No activity yet" /> }}
                            renderItem={(item) => (
                                <List.Item>
                                    <List.Item.Meta
                                        title={item.message}
                                        description={formatRelativeTime(item.createdAt)}
                                    />
                                    <Tag
                                        color={
                                            item.kind === "success"
                                                ? "green"
                                                : item.kind === "warning"
                                                  ? "orange"
                                                  : "blue"
                                        }
                                    >
                                        {item.kind}
                                    </Tag>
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
