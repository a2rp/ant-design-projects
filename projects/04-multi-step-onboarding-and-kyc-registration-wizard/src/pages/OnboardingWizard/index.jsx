import { useState } from "react";
import { Alert, App as AntdApp, Button, Card, Form, Progress, Result, Steps, Typography } from "antd";
import wizardSteps from "../../data/wizardSteps.js";
import PersonalDetailsStep from "../../components/wizard/PersonalDetailsStep/index.jsx";
import AddressStep from "../../components/wizard/AddressStep/index.jsx";
import DocumentUploadStep from "../../components/wizard/DocumentUploadStep/index.jsx";
import ReviewStep from "../../components/wizard/ReviewStep/index.jsx";
import styles from "./styles.module.css";

const OnboardingWizard = () => {
    const [form] = Form.useForm();
    const { message } = AntdApp.useApp();
    const [currentStep, setCurrentStep] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [isAdvancing, setIsAdvancing] = useState(false);
    const step = wizardSteps[currentStep];
    const progressPercent = Math.round(((currentStep + 1) / wizardSteps.length) * 100);

    const goForward = async () => {
        if (isAdvancing) return;
        setIsAdvancing(true);
        try {
            await form.validateFields(step.fields);
            if (currentStep === wizardSteps.length - 1) {
                setIsComplete(true);
                return;
            }
            setCurrentStep((value) => value + 1);
        } catch {
            message.error("Please correct the fields marked above to continue.");
        } finally {
            setIsAdvancing(false);
        }
    };

    const goBack = () => setCurrentStep((value) => Math.max(0, value - 1));
    const editStep = (stepIndex) => setCurrentStep(stepIndex);
    const startOver = () => {
        form.resetFields();
        setCurrentStep(0);
        setIsComplete(false);
    };

    return (
        <section className={styles.wizard} aria-labelledby="wizard-title">
            <div className={styles.intro}>
                <span className={styles.eyebrow}>Guided setup · 4 steps</span>
                <Typography.Title level={1} id="wizard-title">Create your profile</Typography.Title>
                <Typography.Paragraph>Follow each step, then review the sample information before finishing.</Typography.Paragraph>
            </div>
            <Card className={styles.card}>
                <div className={styles.desktopProgress} role="group" aria-label="Registration progress">
                    <Steps current={currentStep} items={wizardSteps.map(({ title }) => ({ title }))} />
                </div>
                <div className={styles.mobileProgress} aria-label={`Step ${currentStep + 1} of ${wizardSteps.length}: ${step.title}`}>
                    <Progress percent={progressPercent} showInfo={false} aria-hidden="true" />
                    <span>Step {currentStep + 1} of {wizardSteps.length} · {step.title}</span>
                </div>
                {isComplete ? (
                    <Result
                        status="success"
                        title="Demo complete"
                        subTitle="Your sample registration was completed in this browser only. No details or files were submitted or saved."
                        extra={<Button type="primary" onClick={startOver}>Start another demo</Button>}
                    />
                ) : (
                    <>
                        <div className={styles.stepHeading} aria-live="polite" aria-atomic="true">
                            <Typography.Title level={2}>{step.title}</Typography.Title>
                            <Typography.Paragraph>{step.description}</Typography.Paragraph>
                        </div>
                        <Alert className={styles.demoAlert} type="info" showIcon message="Demo only: use fictional details. Files stay in your browser and are never uploaded or saved." />
                        <Form form={form} layout="vertical" preserve className={styles.form}>
                            {currentStep === 0 ? <PersonalDetailsStep /> : null}
                            {currentStep === 1 ? <AddressStep /> : null}
                            {currentStep === 2 ? <DocumentUploadStep /> : null}
                            {currentStep === 3 ? <ReviewStep form={form} onEdit={editStep} /> : null}
                            <div className={styles.actions}>
                                <Button onClick={goBack} disabled={currentStep === 0 || isAdvancing}>Back</Button>
                                <Button type="primary" onClick={goForward} loading={isAdvancing}>
                                    {currentStep === wizardSteps.length - 1 ? "Complete demo" : currentStep === wizardSteps.length - 2 ? "Review details" : "Continue"}
                                </Button>
                            </div>
                        </Form>
                    </>
                )}
            </Card>
        </section>
    );
};

export default OnboardingWizard;
