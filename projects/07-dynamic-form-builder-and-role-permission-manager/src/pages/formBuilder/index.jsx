import { useEffect, useState } from "react";
import {
    NavLink,
    useNavigate,
    useParams,
    useSearchParams,
} from "react-router-dom";
import {
    ArrowDownOutlined,
    ArrowLeftOutlined,
    ArrowUpOutlined,
    DeleteOutlined,
    EyeOutlined,
    PlusOutlined,
} from "@ant-design/icons";
import {
    App as AntdApp,
    Button,
    Card,
    Form,
    Input,
    Result,
    Select,
    Space,
    Switch,
    Typography,
} from "antd";

import { useAppData } from "../../context/appDataContext";
import FieldSettings from "../../components/fieldSettings";
import FormPreview from "../../components/formPreview";
import { createId } from "../../utils/storage";
import styles from "./styles.module.css";

const { TextArea } = Input;

const fieldTypes = [
    { label: "Short text", value: "text" },
    { label: "Long text", value: "textarea" },
    { label: "Email", value: "email" },
    { label: "Number", value: "number" },
    { label: "Date", value: "date" },
    { label: "Select", value: "select" },
    { label: "Checkbox", value: "checkbox" },
    { label: "Rating", value: "rating" },
    { label: "Slider", value: "slider" },
    { label: "Autocomplete", value: "autocomplete" },
];

const FormBuilder = () => {
    const { formId } = useParams();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const { message } = AntdApp.useApp();
    const { forms, createForm, updateForm } = useAppData();
    const [form] = Form.useForm();
    const existingForm = forms.find((item) => item.id === formId);
    const [draftValues, setDraftValues] = useState(null);
    const previewOpen = searchParams.get("preview") === "1";

    useEffect(() => {
        if (existingForm) {
            form.setFieldsValue(existingForm);
        } else if (!formId) {
            form.resetFields();
            form.setFieldsValue({
                status: "Draft",
                category: "People",
                fields: [],
            });
        }
    }, [existingForm, form, formId]);

    if (formId && !existingForm) {
        return (
            <Card>
                <Result
                    status="404"
                    title="Form not found"
                    subTitle="This template may have been deleted from the local demo data."
                    extra={
                        <NavLink to="/forms" className="ant-btn ant-btn-primary">
                            Back to forms
                        </NavLink>
                    }
                />
            </Card>
        );
    }

    const handleFinish = (values) => {
        const nextValues = {
            ...values,
            fields: values.fields.map((field) => ({
                ...field,
                id: field.id || createId("field"),
                options:
                    typeof field.options === "string"
                        ? field.options
                              .split(",")
                              .map((option) => option.trim())
                              .filter(Boolean)
                        : field.options ?? [],
            })),
        };

        if (existingForm) {
            updateForm(existingForm.id, nextValues);
            message.success("Form template saved.");
            return;
        }

        const newId = createForm(nextValues);
        message.success("Form template created.");
        navigate(`/forms/${newId}`, { replace: true });
    };

    const submitWithStatus = (status) => {
        form.setFieldValue("status", status);
        form.submit();
    };

    return (
        <div className={styles.page}>
            <NavLink to="/forms" className={styles.backLink}>
                <ArrowLeftOutlined />
                Back to forms
            </NavLink>

            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>
                        {existingForm ? "Edit form" : "Create form"}
                    </Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Set up the template details, then add and arrange its fields.
                    </Typography.Paragraph>
                </div>
                <Space wrap>
                    {existingForm && (
                        <NavLink
                            to={`/forms/${existingForm.id}?preview=1`}
                            className={`ant-btn ${styles.previewButton}`}
                        >
                            <EyeOutlined />
                            Preview
                        </NavLink>
                    )}
                    <Button onClick={() => navigate("/forms")}>Cancel</Button>
                    <Button onClick={() => submitWithStatus("Draft")}>
                        Save draft
                    </Button>
                    <Button
                        type="primary"
                        onClick={() => submitWithStatus("Published")}
                    >
                        Publish form
                    </Button>
                </Space>
            </div>

            <Form
                form={form}
                layout="vertical"
                onFinish={handleFinish}
                onValuesChange={(_, values) => setDraftValues(values)}
                initialValues={
                    existingForm ?? {
                        status: "Draft",
                        category: "People",
                        fields: [],
                    }
                }
            >
                <Form.Item name="status" hidden>
                    <Input />
                </Form.Item>

                <Card title="Template details" className={styles.sectionCard}>
                    <div className={styles.detailsGrid}>
                        <Form.Item
                            label="Form name"
                            name="name"
                            rules={[
                                { required: true, message: "Enter a form name." },
                                { max: 80, message: "Use 80 characters or fewer." },
                            ]}
                        >
                            <Input placeholder="For example, Team onboarding" />
                        </Form.Item>
                        <Form.Item
                            label="Category"
                            name="category"
                            rules={[{ required: true, message: "Choose a category." }]}
                        >
                            <Select
                                showSearch
                                options={[
                                    { label: "People", value: "People" },
                                    { label: "Operations", value: "Operations" },
                                    { label: "Feedback", value: "Feedback" },
                                    { label: "IT and access", value: "IT and access" },
                                ]}
                            />
                        </Form.Item>
                    </div>
                    <Form.Item
                        label="Description"
                        name="description"
                        rules={[
                            { required: true, message: "Add a short description." },
                            { max: 240, message: "Use 240 characters or fewer." },
                        ]}
                    >
                        <TextArea
                            rows={3}
                            showCount
                            maxLength={240}
                            placeholder="Explain what this form is for."
                        />
                    </Form.Item>
                </Card>

                <Card
                    title="Form fields"
                    extra={
                        <Typography.Text type="secondary">
                            Add at least one field. Drag-free controls below let you reorder fields.
                        </Typography.Text>
                    }
                    className={styles.sectionCard}
                >
                    <Form.List
                        name="fields"
                        rules={[
                            {
                                validator: async (_, fields) => {
                                    if (fields?.length) return;
                                    throw new Error("Add at least one field to continue.");
                                },
                            },
                        ]}
                    >
                        {(fields, { add, remove, move }, { errors }) => (
                            <div className={styles.fieldList}>
                                {fields.map((field, index) => (
                                    <Card
                                        key={field.key}
                                        size="small"
                                        className={styles.fieldCard}
                                        title={`Field ${index + 1}`}
                                        extra={
                                            <Space size={4}>
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    icon={<ArrowUpOutlined />}
                                                    disabled={index === 0}
                                                    aria-label={`Move field ${index + 1} up`}
                                                    onClick={() => move(index, index - 1)}
                                                />
                                                <Button
                                                    type="text"
                                                    size="small"
                                                    icon={<ArrowDownOutlined />}
                                                    disabled={index === fields.length - 1}
                                                    aria-label={`Move field ${index + 1} down`}
                                                    onClick={() => move(index, index + 1)}
                                                />
                                                <Button
                                                    danger
                                                    type="text"
                                                    size="small"
                                                    icon={<DeleteOutlined />}
                                                    aria-label={`Remove field ${index + 1}`}
                                                    onClick={() => remove(field.name)}
                                                />
                                            </Space>
                                        }
                                    >
                                        <Form.Item name={[field.name, "id"]} hidden>
                                            <Input />
                                        </Form.Item>
                                        <div className={styles.fieldGrid}>
                                            <Form.Item
                                                label="Field label"
                                                name={[field.name, "label"]}
                                                rules={[
                                                    {
                                                        required: true,
                                                        message: "Enter a field label.",
                                                    },
                                                ]}
                                            >
                                                <Input placeholder="For example, Work email" />
                                            </Form.Item>
                                            <Form.Item
                                                label="Field type"
                                                name={[field.name, "type"]}
                                                rules={[
                                                    {
                                                        required: true,
                                                        message: "Choose a field type.",
                                                    },
                                                ]}
                                            >
                                                <Select options={fieldTypes} />
                                            </Form.Item>
                                            <Form.Item
                                                label="Placeholder"
                                                name={[field.name, "placeholder"]}
                                            >
                                                <Input placeholder="Optional helper text" />
                                            </Form.Item>
                                            <Form.Item
                                                label="Required"
                                                name={[field.name, "required"]}
                                                valuePropName="checked"
                                            >
                                                <Switch />
                                            </Form.Item>
                                            <FieldSettings
                                                form={form}
                                                fieldName={field.name}
                                            />
                                        </div>
                                    </Card>
                                ))}

                                <Form.ErrorList errors={errors} />
                                {fields.length === 0 && (
                                    <div className={styles.emptyFields}>
                                        <Typography.Text type="secondary">
                                            No fields yet. Add a field to start building the form.
                                        </Typography.Text>
                                    </div>
                                )}

                                <Button
                                    type="dashed"
                                    block
                                    icon={<PlusOutlined />}
                                    onClick={() =>
                                        add({
                                            id: createId("field"),
                                            type: "text",
                                            label: "",
                                            required: false,
                                            placeholder: "",
                                            options: [],
                                            min: 0,
                                            max: 5,
                                        })
                                    }
                                >
                                    Add field
                                </Button>
                            </div>
                        )}
                    </Form.List>
                </Card>
            </Form>

            {existingForm && (
                <FormPreview
                    form={{
                        ...existingForm,
                        ...(draftValues ?? {}),
                        fields: draftValues?.fields ?? existingForm.fields,
                    }}
                    open={previewOpen}
                    onClose={() => setSearchParams({})}
                />
            )}
        </div>
    );
};

export default FormBuilder;
