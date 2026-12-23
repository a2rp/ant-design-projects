import { Checkbox, DatePicker, Form, Input, InputNumber, Select, Space, Typography } from "antd";
import { emailRules, phoneRule, requiredRule } from "../../../utils/validationRules.js";
import styles from "./styles.module.css";

const PersonalDetailsStep = () => (
    <div className={styles.fields}>
        <Form.Item label="First name" name="firstName" rules={[requiredRule("first name"), { max: 60, message: "Use 60 characters or fewer." }]}>
            <Input autoComplete="given-name" placeholder="e.g. Avery" />
        </Form.Item>
        <Form.Item label="Last name" name="lastName" rules={[requiredRule("last name"), { max: 60, message: "Use 60 characters or fewer." }]}>
            <Input autoComplete="family-name" placeholder="e.g. Morgan" />
        </Form.Item>
        <Form.Item label="Email address" name="email" rules={emailRules}>
            <Input autoComplete="email" type="email" placeholder="avery@example.com" />
        </Form.Item>
        <Form.Item label="Phone number" name="phone" rules={[requiredRule("phone number"), phoneRule]}>
            <Input autoComplete="tel" type="tel" placeholder="+1 555 010 2040" />
        </Form.Item>
        <Form.Item label="Date of birth" name="birthDate" rules={[{ required: true, message: "Choose your date of birth." }]}>
            <DatePicker className={styles.fullWidth} format="DD MMM YYYY" placeholder="Choose a date" disabledDate={(date) => date?.isAfter(new Date(), "day")} />
        </Form.Item>
        <Form.Item label="Occupation (optional)" name="occupation">
            <Select
                allowClear
                placeholder="Choose an occupation"
                options={[
                    { value: "employed", label: "Employed" },
                    { value: "self-employed", label: "Self-employed" },
                    { value: "student", label: "Student" },
                    { value: "other", label: "Other" },
                ]}
            />
        </Form.Item>
        <Form.Item label="Approx. monthly income (optional)" extra="Sample amount only; no currency conversion is performed.">
            <Space.Compact className={styles.incomeField}>
                <Form.Item name="monthlyIncome" noStyle>
                    <InputNumber className={styles.incomeNumber} min={0} max={100000000} precision={0} placeholder="e.g. 5000" />
                </Form.Item>
                <Typography.Text className={styles.currency}>USD</Typography.Text>
            </Space.Compact>
        </Form.Item>
        <Form.Item name="termsAccepted" valuePropName="checked" rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error("Please confirm to continue.")) }]} className={styles.consent}>
            <Checkbox>I’m using fictional information for this demonstration.</Checkbox>
        </Form.Item>
    </div>
);

export default PersonalDetailsStep;
