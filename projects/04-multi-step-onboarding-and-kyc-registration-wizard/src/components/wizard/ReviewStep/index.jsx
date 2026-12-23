import { Button, Checkbox, Descriptions, Form, Typography } from "antd";
import { EditOutlined } from "@ant-design/icons";
import styles from "./styles.module.css";

const displayValue = (value) => value || "Not provided";
const displayName = (values) => [values.firstName, values.lastName].filter(Boolean).join(" ") || "Not provided";
const displayDate = (value) => value?.format?.("DD MMM YYYY") ?? "Not provided";
const displayLocation = (value) => Array.isArray(value) && value.length ? value.map((part) => part.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase())).join(" / ") : "Not provided";
const displayFiles = (files) => Array.isArray(files) && files.length ? files.map((file) => file.name).join(", ") : "No file selected";

const ReviewGroup = ({ title, editStep, onEdit, children }) => (
    <section className={styles.group} aria-label={title}>
        <div className={styles.groupHeader}>
            <Typography.Title level={3}>{title}</Typography.Title>
            <Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(editStep)}>Edit</Button>
        </div>
        {children}
    </section>
);

const ReviewStep = ({ form, onEdit }) => {
    const values = Form.useWatch([], form) ?? {};

    return (
        <div className={styles.review}>
            <Typography.Paragraph className={styles.intro}>
                Check these fictional sample details. Use Edit to return to a section; no information will be sent when you finish.
            </Typography.Paragraph>
            <ReviewGroup title="Personal details" editStep={0} onEdit={onEdit}>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                    <Descriptions.Item label="Name">{displayName(values)}</Descriptions.Item>
                    <Descriptions.Item label="Email">{displayValue(values.email)}</Descriptions.Item>
                    <Descriptions.Item label="Phone">{displayValue(values.phone)}</Descriptions.Item>
                    <Descriptions.Item label="Date of birth">{displayDate(values.birthDate)}</Descriptions.Item>
                    <Descriptions.Item label="Occupation">{displayValue(values.occupation)}</Descriptions.Item>
                    <Descriptions.Item label="Approx. monthly income">{values.monthlyIncome == null ? "Not provided" : `${Number(values.monthlyIncome).toLocaleString()} USD`}</Descriptions.Item>
                </Descriptions>
            </ReviewGroup>
            <ReviewGroup title="Address" editStep={1} onEdit={onEdit}>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                    <Descriptions.Item label="Location">{displayLocation(values.countryRegion)}</Descriptions.Item>
                    <Descriptions.Item label="Postal code">{displayValue(values.postalCode)}</Descriptions.Item>
                    <Descriptions.Item label="Address" span={2}>{[values.addressLine1, values.addressLine2].filter(Boolean).join(", ") || "Not provided"}</Descriptions.Item>
                </Descriptions>
            </ReviewGroup>
            <ReviewGroup title="Documents" editStep={2} onEdit={onEdit}>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                    <Descriptions.Item label="Document type">{displayValue(values.identityDocumentType)}</Descriptions.Item>
                    <Descriptions.Item label="Identity document">{displayFiles(values.identityDocument)}</Descriptions.Item>
                    <Descriptions.Item label="Supporting document">{displayFiles(values.supportingDocument)}</Descriptions.Item>
                </Descriptions>
            </ReviewGroup>
            <Form.Item
                name="reviewConsent"
                valuePropName="checked"
                rules={[{ validator: (_, checked) => checked ? Promise.resolve() : Promise.reject(new Error("Confirm the demo notice before continuing.")) }]}
                className={styles.consent}
            >
                <Checkbox>I understand this is a local demo and my sample information is not submitted or stored.</Checkbox>
            </Form.Item>
        </div>
    );
};

export default ReviewStep;
