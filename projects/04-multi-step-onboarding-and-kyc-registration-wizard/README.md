# Multi-Step Onboarding and KYC Registration Wizard

A responsive, single-page onboarding flow built with React and Ant Design. The example guides a fictional user through personal details, address, document selection, and a final review.

> **Frontend demonstration only.** Do not enter real identity or financial information. The app has no backend: it does not upload documents, send form data, or save entries after you leave or refresh the page.

## Screenshots

### Desktop wizard

![Desktop view of the four-step onboarding wizard](docs/screenshots/wizard.png)

### Narrow-screen layout

![Responsive onboarding wizard layout on a narrow screen](docs/screenshots/mobile.png)

## What the wizard demonstrates

| Step | What you can try | Ant Design components |
| --- | --- | --- |
| Personal details | Required name, email, phone, and birth date; optional occupation and sample income; fictional-data confirmation | `Form`, `Input`, `InputNumber`, `DatePicker`, `Select`, `Checkbox` |
| Address | Select a sample country, region, and city; enter address and postal code | `Cascader`, `Input`, `Form` validation |
| Documents | Choose a document type and select one required and one optional local file | `Select`, `Upload`, `Upload.Dragger` |
| Review | Inspect the summary, edit earlier sections, confirm the demo notice, and complete the flow | `Descriptions`, `Button`, `Checkbox`, `Result` |

The four-step progress indicator uses `Steps` on wider layouts and a compact progress bar on narrow screens. Back and Continue keep entered values in the active page form. The reserved demo email `used@example.test` triggers a simulated asynchronous validation message; it does not contact a service.

## Document selection behavior

The file picker accepts PDF, PNG, and JPG files up to 5 MB. Ant Design's `beforeUpload` hook prevents network uploads; selected files remain only in the page's in-memory form state. They are cleared when the page is refreshed or the demo is restarted. Use fictional sample files only.

## Deployment

- Production URL: [04-multi-step-onboarding-and-kyc-re.vercel.app](https://04-multi-step-onboarding-and-kyc-re.vercel.app)
- **Access note:** Vercel Authentication is currently enabled, so visitors need an authorized Vercel account to open the deployment.
- Deployment is managed from this project directory with the Vercel CLI.
## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Run the project checks and production build with:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    BrandHeader/
    PageFooter/
    wizard/
      PersonalDetailsStep/
      AddressStep/
      DocumentUploadStep/
      ReviewStep/
  data/
    locationOptions.js
    wizardSteps.js
  pages/
    OnboardingWizard/
  theme/
    themeConfig.js
  utils/
    validationRules.js
public/
  favicon.ico
  logo.png
  preview.png
  profile.png
```

## Limitations

This project is a frontend learning example, not a real identity-verification service. It has no authentication, server-side validation, document storage, identity checks, or data-submission endpoint. No real user documents or details should be entered.

## License

MIT. See the repository's [LICENSE](../../LICENSE).

