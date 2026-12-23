import { AutoComplete, Button, Cascader, Checkbox, ColorPicker, DatePicker, Form, Input, InputNumber, Mentions, Radio, Rate, Select, Slider, Space, Switch, TimePicker, Transfer, TreeSelect, Upload } from "antd";

const options = [
    { label: "Planning", value: "planning" },
    { label: "In progress", value: "in-progress" },
    { label: "Complete", value: "complete" },
];

const treeOptions = [
    { title: "Foundations", value: "foundations", children: [{ title: "Colors", value: "colors" }] },
    { title: "Components", value: "components", children: [{ title: "Data Entry", value: "data-entry" }] },
];

const DataEntryPreview = ({ componentName }) => {
    switch (componentName) {
        case "AutoComplete":
            return <AutoComplete options={options} placeholder="Choose a status" style={{ width: 240 }} />;
        case "Cascader":
            return <Cascader options={[{ value: "design", label: "Design", children: [{ value: "tokens", label: "Tokens" }] }, { value: "components", label: "Components", children: [{ value: "buttons", label: "Buttons" }] }]} placeholder="Select a topic" />;
        case "Checkbox":
            return <Space direction="vertical"><Checkbox>Include archived records</Checkbox><Checkbox defaultChecked>Send a weekly summary</Checkbox></Space>;
        case "ColorPicker":
            return <ColorPicker defaultValue="#595959" showText />;
        case "DatePicker":
            return <Space wrap><DatePicker /><DatePicker.RangePicker /></Space>;
        case "Form":
            return <Form layout="vertical" style={{ maxWidth: 360 }}><Form.Item label="Project name" name="project" rules={[{ required: true }]}><Input placeholder="Enter a project name" /></Form.Item><Form.Item label="Status" name="status"><Select options={options} placeholder="Choose a status" /></Form.Item><Button type="primary" htmlType="submit">Save project</Button></Form>;
        case "Input":
            return <Space direction="vertical" style={{ width: "100%", maxWidth: 360 }}><Input placeholder="Project name" /><Input.Search placeholder="Search projects" enterButton="Search" /><Input.TextArea rows={3} placeholder="Add a short description" /></Space>;
        case "InputNumber":
            return <InputNumber min={1} max={100} defaultValue={12} addonAfter="seats" />;
        case "Mentions":
            return <Mentions options={[{ value: "ashish", label: "Ashish Ranjan" }, { value: "design", label: "Design team" }]} placeholder="Write a note and mention someone" />;
        case "Radio":
            return <Radio.Group options={[{ label: "Monthly", value: "monthly" }, { label: "Yearly", value: "yearly" }]} defaultValue="monthly" />;
        case "Rate":
            return <Rate defaultValue={4} />;
        case "Select":
            return <Select mode="multiple" allowClear style={{ width: 280 }} defaultValue={["planning"]} options={options} placeholder="Choose statuses" />;
        case "Slider":
            return <Slider defaultValue={40} style={{ width: 280 }} />;
        case "Switch":
            return <Space><Switch defaultChecked /><span>Notifications enabled</span></Space>;
        case "TimePicker":
            return <TimePicker.RangePicker />;
        case "Transfer":
            return <Transfer dataSource={[{ key: "1", title: "Design" }, { key: "2", title: "Engineering" }, { key: "3", title: "Support" }]} render={(item) => item.title} />;
        case "TreeSelect":
            return <TreeSelect treeData={treeOptions} placeholder="Select a topic" style={{ width: 260 }} />;
        case "Upload":
            return <Upload beforeUpload={() => false}><Button>Select a file</Button></Upload>;
        default:
            return null;
    }
};

export default DataEntryPreview;
