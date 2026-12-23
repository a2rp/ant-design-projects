const wizardSteps = [
    {
        key: "personal",
        title: "Personal details",
        description: "Tell us a little about yourself.",
        fields: ["firstName", "lastName", "email", "phone", "birthDate", "occupation", "monthlyIncome", "termsAccepted"],
    },
    {
        key: "address",
        title: "Address",
        description: "Add the address for this sample profile.",
        fields: ["countryRegion", "addressLine1", "addressLine2", "postalCode"],
    },
    {
        key: "documents",
        title: "Documents",
        description: "Choose sample files from your device. Nothing is uploaded.",
        fields: ["identityDocumentType", "identityDocument"],
    },
    {
        key: "review",
        title: "Review",
        description: "Check your entries before completing the demo.",
        fields: ["reviewConsent"],
    },
];

export default wizardSteps;
