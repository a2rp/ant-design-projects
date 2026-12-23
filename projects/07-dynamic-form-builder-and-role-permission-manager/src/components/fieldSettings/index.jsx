import { Form, InputNumber, Select, Typography } from "antd";
import styles from "./styles.module.css";

const FieldSettings = ({ form, fieldName }) => (
    <Form.Item
        noStyle
        shouldUpdate={(previous, current) =>
            previous.fields?.[fieldName]?.type !==
            current.fields?.[fieldName]?.type
        }
    >
        {() => {
            const type = form.getFieldValue(["fields", fieldName, "type"]);

            if (type === "select" || type === "autocomplete") {
                return (
                    <Form.Item
                        label="Choices"
                        name={[fieldName, "options"]}
                        rules={[
                            {
                                validator: async (_, options) => {
                                    if (options?.length) return;
                                    throw new Error("Add at least one choice.");
                                },
                            },
                        ]}
                    >
                        <Select
                            mode="tags"
                            tokenSeparators={[",", "Enter"]}
                            placeholder="Type each choice and press Enter"
                        />
                    </Form.Item>
                );
            }

            if (type === "rating") {
                return (
                    <Form.Item
                        label="Maximum rating"
                        name={[fieldName, "max"]}
                        rules={[{ required: true, message: "Choose a maximum." }]}
                    >
                        <InputNumber min={2} max={10} />
                    </Form.Item>
                );
            }

            if (type === "slider") {
                return (
                    <div>
                        <Typography.Text type="secondary">Slider range</Typography.Text>
                        <div className={styles.rangeInputs}>
                            <Form.Item
                                name={[fieldName, "min"]}
                                rules={[{ required: true, message: "Set a minimum." }]}
                            >
                                <InputNumber aria-label="Slider minimum" />
                            </Form.Item>
                            <Form.Item
                                name={[fieldName, "max"]}
                                dependencies={[["fields", fieldName, "min"]]}
                                rules={[
                                    { required: true, message: "Set a maximum." },
                                    {
                                        validator: async (_, value) => {
                                            const minimum = form.getFieldValue([
                                                "fields",
                                                fieldName,
                                                "min",
                                            ]);
                                            if (
                                                value === undefined ||
                                                minimum === undefined ||
                                                value > minimum
                                            ) {
                                                return;
                                            }
                                            throw new Error(
                                                "Maximum must be greater than minimum.",
                                            );
                                        },
                                    },
                                ]}
                            >
                                <InputNumber aria-label="Slider maximum" />
                            </Form.Item>
                        </div>
                    </div>
                );
            }

            return null;
        }}
    </Form.Item>
);

export default FieldSettings;
