import { useState } from "react";
import {
    AutoComplete,
    Button,
    Checkbox,
    DatePicker,
    Drawer,
    Form,
    Input,
    InputNumber,
    Rate,
    Result,
    Select,
    Slider,
    Typography,
} from "antd";

import styles from "./styles.module.css";

const { TextArea } = Input;

const normalizeOptions = (options) =>
    Array.isArray(options)
        ? options
        : typeof options === "string"
          ? options.split(",").map((option) => option.trim()).filter(Boolean)
          : [];

const getControl = (field) => {
    const placeholder = field.placeholder || `Enter ${field.label.toLowerCase()}`;

    switch (field.type) {
        case "textarea":
            return <TextArea rows={4} placeholder={placeholder} />;
        case "email":
            return <Input type="email" placeholder={placeholder} />;
        case "number":
            return <InputNumber className={styles.fullWidth} placeholder={placeholder} />;
        case "date":
            return <DatePicker className={styles.fullWidth} />;
        case "select":
            return (
                <Select
                    placeholder={placeholder}
                    options={normalizeOptions(field.options).map((value) => ({
                        label: value,
                        value,
                    }))}
                />
            );
        case "checkbox":
            return <Checkbox>Yes</Checkbox>;
        case "rating":
            return <Rate count={field.max || 5} />;
        case "slider":
            return (
                <Slider
                    min={Number(field.min ?? 0)}
                    max={Number(field.max ?? 10)}
                    marks={{
                        [Number(field.min ?? 0)]: String(field.min ?? 0),
                        [Number(field.max ?? 10)]: String(field.max ?? 10),
                    }}
                />
            );
        case "autocomplete":
            return (
                <AutoComplete
                    options={normalizeOptions(field.options).map((value) => ({
                        label: value,
                        value,
                    }))}
                    filterOption={(input, option) =>
                        option.value.toLowerCase().includes(input.toLowerCase())
                    }
                >
                    <Input placeholder={placeholder} />
                </AutoComplete>
            );
        default:
            return <Input placeholder={placeholder} />;
    }
};

const FormPreview = ({ form, open, onClose }) => {
    const [submitted, setSubmitted] = useState(false);

    return (
        <Drawer
            title="Form preview"
            placement="right"
            width={Math.min(640, window.innerWidth)}
            open={open}
            onClose={() => {
                setSubmitted(false);
                onClose();
            }}
            className={styles.drawer}
        >
            {submitted ? (
                <Result
                    status="success"
                    title="Demo response submitted"
                    subTitle="This preview response is not sent to a server."
                    extra={
                        <Button type="primary" onClick={() => setSubmitted(false)}>
                            Try the form again
                        </Button>
                    }
                />
            ) : (
                <div className={styles.preview}>
                    <Typography.Title level={3}>{form?.name || "Untitled form"}</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        {form?.description || "Complete the fields below to preview this form."}
                    </Typography.Paragraph>
                    <Form layout="vertical" onFinish={() => setSubmitted(true)}>
                        {(form?.fields ?? []).map((field, index) => (
                            <Form.Item
                                key={field.id || `${field.label}-${index}`}
                                label={field.label || `Field ${index + 1}`}
                                name={field.id || `field-${index}`}
                                valuePropName={field.type === "checkbox" ? "checked" : "value"}
                                rules={
                                    field.required
                                        ? [
                                              {
                                                  required: true,
                                                  message: `${field.label || "This field"} is required.`,
                                              },
                                          ]
                                        : []
                                }
                            >
                                {getControl(field)}
                            </Form.Item>
                        ))}
                        {(form?.fields ?? []).length === 0 && (
                            <Typography.Text type="secondary">
                                Add fields in the editor to preview the form.
                            </Typography.Text>
                        )}
                        <Button
                            type="primary"
                            htmlType="submit"
                            disabled={(form?.fields ?? []).length === 0}
                        >
                            Submit demo response
                        </Button>
                    </Form>
                </div>
            )}
        </Drawer>
    );
};

export default FormPreview;
