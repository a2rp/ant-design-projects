import { useState } from "react";
import { Alert, Button, Card, Form, Steps, Typography } from "antd";
import wizardSteps from "../../data/wizardSteps.js";
import PersonalDetailsStep from "../../components/wizard/PersonalDetailsStep/index.jsx";
import AddressStep from "../../components/wizard/AddressStep/index.jsx";
import DocumentUploadStep from "../../components/wizard/DocumentUploadStep/index.jsx";
import styles from "./styles.module.css";

const OnboardingWizard = () => {
    const [form] = Form.useForm();
    const [currentStep, setCurrentStep] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const step = wizardSteps[currentStep];

    const goForward = async () => {
        await form.validateFields(step.fields);
        if (currentStep === wizardSteps.length - 1) {
            setIsComplete(true);
            return;
        }
        setCurrentStep((value) => value + 1);
    };

    const goBack = () => setCurrentStep((value) => Math.max(0, value - 1));

    return (
        <section className={styles.wizard} aria-labelledby="wizard-title">
            <div className={styles.intro}>
                <span className={styles.eyebrow}>Guided setup · 4 steps</span>
                <Typography.Title level={1} id="wizard-title">Create your profile</Typography.Title>
                <Typography.Paragraph>Follow each step, then review the sample information before finishing.</Typography.Paragraph>
            </div>
            <Card className={styles.card}>
                <Steps current={currentStep} items={wizardSteps.map(({ title }) => ({ title }))} />
                <div className={styles.stepHeading} aria-live="polite">
                    <Typography.Title level={2}>{isComplete ? "Demo complete" : step.title}</Typography.Title>
                    <Typography.Paragraph>{isComplete ? "Your sample registration has been completed in this browser only." : step.description}</Typography.Paragraph>
                </div>
                <Alert className={styles.demoAlert} type="info" showIcon message="Demo only: use fictional details. Files stay in your browser and are never uploaded or saved." />
                {isComplete ? (
                    <div className={styles.placeholder} role="status">
                        <Typography.Title level={3}>You’ve reached the end of the sample flow.</Typography.Title>
                        <Button type="primary" onClick={() => { form.resetFields(); setCurrentStep(0); setIsComplete(false); }}>Start another demo</Button>
                    </div>
                ) : (
                    <Form form={form} layout="vertical" preserve className={styles.form}>
                        {currentStep === 0 ? <PersonalDetailsStep /> : null}
                        {currentStep === 1 ? <AddressStep /> : null}
                        {currentStep === 2 ? <DocumentUploadStep /> : null}
                        {currentStep === 3 ? (
                            <div className={styles.placeholder}>
                                <Typography.Title level={3}>{step.title}</Typography.Title>
                                <Typography.Paragraph>Review details will be added next.</Typography.Paragraph>
                            </div>
                        ) : null}
                        <div className={styles.actions}>
                            <Button onClick={goBack} disabled={currentStep === 0}>Back</Button>
                            <Button type="primary" onClick={goForward}>
                                {currentStep === wizardSteps.length - 1 ? "Complete demo" : currentStep === wizardSteps.length - 2 ? "Review details" : "Continue"}
                            </Button>
                        </div>
                    </Form>
                )}
            </Card>
        </section>
    );
};

export default OnboardingWizard;
