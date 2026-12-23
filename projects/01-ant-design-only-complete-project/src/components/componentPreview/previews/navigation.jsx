import { Anchor, Breadcrumb, Button, Dropdown, Menu, Pagination, Steps, Tabs } from "antd";

const NavigationPreview = ({ componentName }) => {
    switch (componentName) {
        case "Anchor":
            return <Anchor items={[{ key: "overview", href: "#overview", title: "Overview" }, { key: "examples", href: "#examples", title: "Examples" }]} />;
        case "Breadcrumb":
            return <Breadcrumb items={[{ title: "Home" }, { title: "Components" }, { title: "Button" }]} />;
        case "Dropdown":
            return <Dropdown menu={{ items: [{ key: "edit", label: "Edit" }, { key: "duplicate", label: "Duplicate" }, { key: "archive", label: "Archive" }] }}><Button>Actions</Button></Dropdown>;
        case "Menu":
            return <Menu mode="horizontal" items={[{ key: "overview", label: "Overview" }, { key: "activity", label: "Activity" }, { key: "settings", label: "Settings" }]} />;
        case "Pagination":
            return <Pagination defaultCurrent={2} total={80} showSizeChanger />;
        case "Steps":
            return <Steps current={1} items={[{ title: "Account" }, { title: "Profile" }, { title: "Review" }]} />;
        case "Tabs":
            return <Tabs items={[{ key: "details", label: "Details", children: "Project details and settings." }, { key: "members", label: "Members", children: "People who can access this project." }]} />;
        default:
            return null;
    }
};

export default NavigationPreview;
