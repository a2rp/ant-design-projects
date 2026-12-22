import { useState } from "react";
import {
    EditableProTable,
    ProDescriptions,
    ProForm,
    ProFormText,
    ProLayout,
    ProList,
    ProTable,
} from "@ant-design/pro-components";
import { Card, Tag, Typography } from "antd";
import styles from "./styles.module.css";

const { Text } = Typography;

const projectRows = [
    { id: "p1", name: "Website refresh", owner: "Ari", status: "Active" },
    { id: "p2", name: "Help center", owner: "Dev", status: "Planning" },
];

const ProDemo = ({ slug }) => {
    const [saved, setSaved] = useState(false);
    const [editableRows, setEditableRows] = useState([
        { id: "person-1", name: "Ari", role: "Designer" },
    ]);

    if (slug === "pro-layout") {
        return (
            <ProLayout
                className={styles.proLayout}
                title="Workspace demo"
                location={{ pathname: "/projects" }}
                menuDataRender={() => [{ path: "/projects", name: "Projects" }]}
            >
                <Card title="Project workspace">
                    <Text>This application shell keeps navigation and page content in a consistent layout.</Text>
                </Card>
            </ProLayout>
        );
    }

    if (slug === "pro-form") {
        return (
            <>
                <ProForm
                    className={styles.proForm}
                    onFinish={async () => {
                        setSaved(true);
                        return true;
                    }}
                    submitter={{ searchConfig: { submitText: "Create project" } }}
                >
                    <ProFormText
                        name="projectName"
                        label="Project name"
                        placeholder="Example: Customer portal"
                        rules={[{ required: true, message: "Enter a project name." }]}
                    />
                </ProForm>
                {saved && <Text type="success">The sample project passed validation.</Text>}
            </>
        );
    }

    if (slug === "pro-table") {
        return (
            <ProTable
                rowKey="id"
                search={false}
                options={false}
                pagination={{ showTotal: (total) => `Total ${total} projects` }}
                columns={[
                    { title: "Project", dataIndex: "name" },
                    { title: "Owner", dataIndex: "owner" },
                    { title: "Status", dataIndex: "status", render: (_, record) => <Tag color={record.status === "Active" ? "green" : "blue"}>{record.status}</Tag> },
                ]}
                request={async () => ({ data: projectRows, success: true, total: projectRows.length })}
            />
        );
    }

    if (slug === "pro-descriptions") {
        return (
            <ProDescriptions
                title="Project details"
                column={2}
                dataSource={{ name: "Website refresh", owner: "Ari", status: "Active", dueDate: "Jan 15" }}
                columns={[
                    { title: "Project", dataIndex: "name" },
                    { title: "Owner", dataIndex: "owner" },
                    { title: "Status", dataIndex: "status" },
                    { title: "Due date", dataIndex: "dueDate" },
                ]}
            />
        );
    }

    if (slug === "pro-list") {
        return (
            <ProList
                rowKey="id"
                dataSource={projectRows}
                metas={{
                    title: { dataIndex: "name" },
                    description: { dataIndex: "owner", title: "Owner" },
                    subTitle: { dataIndex: "status", render: (_, record) => <Tag>{record.status}</Tag> },
                }}
            />
        );
    }

    if (slug === "editable-pro-table") {
        return (
            <EditableProTable
                rowKey="id"
                value={editableRows}
                onChange={setEditableRows}
                recordCreatorProps={{ position: "bottom", record: () => ({ id: `person-${Date.now()}` }) }}
                columns={[
                    { title: "Name", dataIndex: "name", formItemProps: { rules: [{ required: true, message: "Enter a name." }] } },
                    { title: "Role", dataIndex: "role" },
                    { title: "Actions", valueType: "option" },
                ]}
            />
        );
    }

    return null;
};

export default ProDemo;
