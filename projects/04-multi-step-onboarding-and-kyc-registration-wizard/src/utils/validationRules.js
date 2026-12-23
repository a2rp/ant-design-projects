export const requiredRule = (label) => ({ required: true, message: `Please enter your ${label}.` });

export const emailRules = [
    { required: true, message: "Please enter your email address." },
    { type: "email", message: "Enter an email address in a format like name@example.com." },
    {
        validator: async (_, value) => {
            if (!value || value.toLowerCase() !== "used@example.test") return;
            await new Promise((resolve) => setTimeout(resolve, 450));
            throw new Error("This reserved demo address is marked as already used.");
        },
    },
];

export const phoneRule = {
    pattern: /^\+?[0-9 ()-]{7,20}$/,
    message: "Enter a phone number with 7 to 20 digits or common separators.",
};

export const postalCodeRule = {
    pattern: /^[A-Za-z0-9][A-Za-z0-9 -]{2,11}$/,
    message: "Enter a valid postal code using 3 to 12 letters or numbers.",
};
