import { Cascader, Form, Input } from "antd";
import locationOptions from "../../../data/locationOptions.js";
import { postalCodeRule, requiredRule } from "../../../utils/validationRules.js";
import styles from "./styles.module.css";

const AddressStep = () => (
    <div className={styles.fields}>
        <Form.Item
            className={styles.fullRow}
            label="Country, region, and city"
            name="countryRegion"
            rules={[{ required: true, message: "Choose a country, region, and city." }]}
        >
            <Cascader
                options={locationOptions}
                placeholder="Choose your location"
                showSearch
                expandTrigger="click"
                displayRender={(labels) => labels.join(" / ")}
            />
        </Form.Item>
        <Form.Item className={styles.fullRow} label="Address line 1" name="addressLine1" rules={[requiredRule("street address"), { max: 120, message: "Use 120 characters or fewer." }]}>
            <Input autoComplete="address-line1" placeholder="Street and number" />
        </Form.Item>
        <Form.Item className={styles.fullRow} label="Address line 2 (optional)" name="addressLine2" rules={[{ max: 120, message: "Use 120 characters or fewer." }]}>
            <Input autoComplete="address-line2" placeholder="Apartment, suite, or unit" />
        </Form.Item>
        <Form.Item label="Postal code" name="postalCode" rules={[requiredRule("postal code"), postalCodeRule]}>
            <Input autoComplete="postal-code" placeholder="e.g. 10001" />
        </Form.Item>
    </div>
);

export default AddressStep;
