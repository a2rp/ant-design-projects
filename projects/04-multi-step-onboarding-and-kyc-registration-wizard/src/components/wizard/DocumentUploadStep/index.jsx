import { InboxOutlined } from "@ant-design/icons";
import { Form, Select, Typography, Upload } from "antd";
import styles from "./styles.module.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg"];

const normalizeFileList = (event) => Array.isArray(event) ? event : event?.fileList ?? [];

const keepValidFileLocal = (file) => {
    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    const validType = ACCEPTED_EXTENSIONS.includes(extension);
    const validSize = file.size <= MAX_FILE_SIZE;

    return validType && validSize ? false : Upload.LIST_IGNORE;
};

const fileRequiredRule = {
    validator: (_, files) => files?.length ? Promise.resolve() : Promise.reject(new Error("Choose a sample identity document to continue.")),
};

const DocumentUploadStep = () => (
    <div className={styles.content}>
        <Typography.Paragraph className={styles.notice}>
            For this demo, select a fictional sample file only. The browser keeps the selection in memory; this app has no upload service.
        </Typography.Paragraph>
        <Form.Item label="Document type" name="identityDocumentType" rules={[{ required: true, message: "Choose a document type." }]}>
            <Select
                placeholder="Choose a sample document type"
                options={[
                    { value: "passport", label: "Passport" },
                    { value: "driving-licence", label: "Driving licence" },
                    { value: "identity-card", label: "National identity card" },
                ]}
            />
        </Form.Item>
        <Form.Item
            label="Identity document (required)"
            name="identityDocument"
            valuePropName="fileList"
            getValueFromEvent={normalizeFileList}
            rules={[fileRequiredRule]}
            extra="PDF, PNG, or JPG; 5 MB maximum. The file is not sent to a server."
        >
            <Upload.Dragger
                className={styles.dropArea}
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                maxCount={1}
                beforeUpload={keepValidFileLocal}
            >
                <p className="ant-upload-drag-icon"><InboxOutlined /></p>
                <p className="ant-upload-text">Choose a sample document or drop it here</p>
                <p className="ant-upload-hint">Fictional files only. Nothing leaves this browser.</p>
            </Upload.Dragger>
        </Form.Item>
        <Form.Item
            label="Supporting document (optional)"
            name="supportingDocument"
            valuePropName="fileList"
            getValueFromEvent={normalizeFileList}
            extra="Same file types and 5 MB limit; local selection only."
        >
            <Upload
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                maxCount={1}
                beforeUpload={keepValidFileLocal}
            >
                <button type="button" className={styles.secondaryUpload}>Choose optional file</button>
            </Upload>
        </Form.Item>
    </div>
);

export default DocumentUploadStep;
