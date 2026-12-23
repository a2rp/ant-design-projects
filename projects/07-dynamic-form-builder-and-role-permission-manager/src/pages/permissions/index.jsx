import { useMemo, useState } from "react";
import { NavLink, useSearchParams } from "react-router-dom";
import {
    CheckCircleOutlined,
    SaveOutlined,
    SafetyCertificateOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import {
    App as AntdApp,
    AutoComplete,
    Button,
    Card,
    Empty,
    Input,
    Space,
    Tabs,
    Tag,
    Transfer,
    Tree,
    TreeSelect,
    Typography,
} from "antd";

import { useAppData } from "../../context/appDataContext";
import styles from "./styles.module.css";

const Permissions = () => {
    const { roles, permissionGroups, updateRole } = useAppData();
    const { message } = AntdApp.useApp();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialRoleId = searchParams.get("role") || roles[0]?.id || "";
    const initialRole = roles.find((role) => role.id === initialRoleId);
    const [selectedRoleId, setSelectedRoleId] = useState(initialRoleId);
    const [roleQuery, setRoleQuery] = useState(initialRole?.name ?? "");
    const [scopeValues, setScopeValues] = useState([]);
    const [targetKeys, setTargetKeys] = useState(initialRole?.permissions ?? []);

    const selectedRole = roles.find((role) => role.id === selectedRoleId);

    const dataSource = useMemo(
        () =>
            permissionGroups.flatMap((group) =>
                group.children.map((permission) => ({
                    key: permission.key,
                    title: permission.title,
                    description: group.title,
                })),
            ),
        [permissionGroups],
    );

    const allowedKeys = useMemo(
        () => new Set(dataSource.map((permission) => permission.key)),
        [dataSource],
    );

    const chooseRole = (roleId) => {
        const nextRole = roles.find((role) => role.id === roleId);
        setSelectedRoleId(roleId);
        setRoleQuery(nextRole?.name ?? "");
        setTargetKeys(nextRole?.permissions ?? []);
        setSearchParams(roleId ? { role: roleId } : {});
    };

    const selectedScopeKeys = new Set(scopeValues.map(String));
    const visibleData = dataSource.filter(
        (permission) =>
            selectedScopeKeys.size === 0 ||
            selectedScopeKeys.has(permission.key) ||
            selectedScopeKeys.has(permission.key.split(".")[0]),
    );
    const visibleKeys = new Set(visibleData.map((permission) => permission.key));
    const selectedCount = selectedRole?.permissions.length ?? 0;
    const activeCount = targetKeys.length;
    const assignmentDisabled = !selectedRole || selectedRole.status !== "Active";

    const treeData = permissionGroups.map((group) => ({
        key: group.key,
        title: group.title,
        children: group.children.map((permission) => ({
            key: permission.key,
            title: permission.title,
        })),
    }));

    const saveAssignments = () => {
        if (!selectedRole) return;
        updateRole(selectedRole.id, { permissions: targetKeys });
        message.success(`Permissions saved for ${selectedRole.name}.`);
    };

    const discardChanges = () => {
        setTargetKeys(selectedRole?.permissions ?? []);
        setScopeValues([]);
    };

    const transferTab = (
        <div className={styles.tabContent}>
            <Typography.Paragraph type="secondary">
                Move permissions to the right to grant them to this role. Search the list or
                choose a permission group to narrow the visible items.
            </Typography.Paragraph>
            <Transfer
                className={styles.transfer}
                style={{ width: "100%" }}
                dataSource={visibleData}
                targetKeys={targetKeys.filter((key) => visibleKeys.has(key))}
                disabled={assignmentDisabled}
                showSearch
                titles={["Available permissions", "Assigned to role"]}
                oneWay={false}
                render={(item) => (
                    <span>
                        <strong>{item.title}</strong>
                        <small>{item.description}</small>
                    </span>
                )}
                onChange={(nextVisibleKeys) => {
                    setTargetKeys((current) => {
                        const hiddenAssignments = current.filter(
                            (key) => !visibleKeys.has(key),
                        );
                        return [
                            ...hiddenAssignments,
                            ...nextVisibleKeys.filter((key) => visibleKeys.has(key)),
                        ];
                    });
                }}
            />
        </div>
    );

    const hierarchyTab = (
        <div className={styles.treePanel}>
            <div className={styles.treeIntro}>
                <Typography.Paragraph type="secondary">
                    Check individual actions or an entire group. The same assignment is shown in
                    the two-column view.
                </Typography.Paragraph>
                <Tag icon={<CheckCircleOutlined />} color="blue">
                    {activeCount} selected
                </Tag>
            </div>
            <Tree
                checkable
                blockNode
                defaultExpandAll
                disabled={assignmentDisabled}
                treeData={treeData}
                checkedKeys={targetKeys}
                onCheck={(checked) => {
                    const checkedKeys = Array.isArray(checked)
                        ? checked
                        : checked.checked;
                    setTargetKeys(checkedKeys.filter((key) => allowedKeys.has(key)));
                }}
            />
        </div>
    );

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>Permissions</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Assign clear, reviewable access to each workspace role.
                    </Typography.Paragraph>
                </div>
                <Space wrap>
                    <Button onClick={discardChanges}>Discard changes</Button>
                    <Button
                        type="primary"
                        icon={<SaveOutlined />}
                        disabled={assignmentDisabled}
                        onClick={saveAssignments}
                    >
                        Save permissions
                    </Button>
                </Space>
            </div>

            {roles.length === 0 ? (
                <Card>
                    <Empty
                        description="Create a role before assigning permissions."
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                    >
                        <NavLink to="/roles" className="ant-btn ant-btn-primary">
                            Open roles
                        </NavLink>
                    </Empty>
                </Card>
            ) : (
                <>
                    <Card className={styles.roleCard}>
                        <div className={styles.roleControls}>
                            <div className={styles.rolePicker}>
                                <Typography.Text strong>Choose a role</Typography.Text>
                                <AutoComplete
                                    value={roleQuery}
                                    options={roles.map((role) => ({
                                        value: role.name,
                                        label: `${role.name} · ${role.status}`,
                                    }))}
                                    filterOption={(input, option) =>
                                        option.value.toLowerCase().includes(input.toLowerCase())
                                    }
                                    onChange={setRoleQuery}
                                    onSelect={(name) => {
                                        const role = roles.find((item) => item.name === name);
                                        if (role) chooseRole(role.id);
                                    }}
                                >
                                    <InputWithTeamIcon />
                                </AutoComplete>
                            </div>

                            <div className={styles.scopePicker}>
                                <Typography.Text strong>Permission group scope</Typography.Text>
                                <TreeSelect
                                    allowClear
                                    treeCheckable
                                    showCheckedStrategy={TreeSelect.SHOW_PARENT}
                                    placeholder="Show all groups"
                                    treeDefaultExpandAll
                                    treeData={treeData.map(({ key, title, children }) => ({
                                        value: key,
                                        title,
                                        children: children.map((child) => ({
                                            value: child.key,
                                            title: child.title,
                                        })),
                                    }))}
                                    value={scopeValues}
                                    onChange={(values) =>
                                        setScopeValues(
                                            Array.isArray(values)
                                                ? values
                                                : values
                                                  ? [values]
                                                  : [],
                                        )
                                    }
                                />
                            </div>

                            <div className={styles.roleSummary}>
                                <Space>
                                    <TeamOutlined />
                                    <Typography.Text>
                                        {selectedRole?.members.length ?? 0} members
                                    </Typography.Text>
                                    <Tag
                                        color={selectedRole?.status === "Active" ? "green" : "default"}
                                    >
                                        {selectedRole?.status ?? "No role selected"}
                                    </Tag>
                                </Space>
                                {selectedRole && (
                                    <Typography.Text type="secondary">
                                        Currently saved: {selectedCount} permissions
                                    </Typography.Text>
                                )}
                            </div>
                        </div>
                    </Card>

                    {assignmentDisabled && selectedRole && (
                        <Card size="small" className={styles.inactiveNotice}>
                            <Typography.Text type="warning">
                                This role is inactive. Activate it from its details page before
                                changing permissions.
                            </Typography.Text>
                            <NavLink to={`/roles/${selectedRole.id}`}>Open role details</NavLink>
                        </Card>
                    )}

                    <Card
                        title={
                            <Space>
                                <SafetyCertificateOutlined />
                                Permission assignments
                            </Space>
                        }
                        className={styles.assignmentCard}
                    >
                        <Tabs
                            items={[
                                {
                                    key: "transfer",
                                    label: "Assign actions",
                                    children: transferTab,
                                },
                                {
                                    key: "tree",
                                    label: "Browse hierarchy",
                                    children: hierarchyTab,
                                },
                            ]}
                        />
                    </Card>
                </>
            )}
        </div>
    );
};

const InputWithTeamIcon = (props) => (
    <Input
        {...props}
        prefix={<TeamOutlined />}
        placeholder="Search a role"
        aria-label="Search a role"
    />
);

export default Permissions;
