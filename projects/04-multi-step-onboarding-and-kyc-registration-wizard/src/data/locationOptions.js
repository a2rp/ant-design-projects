const locationOptions = [
    {
        value: "india",
        label: "India",
        children: [
            {
                value: "delhi",
                label: "Delhi",
                children: [
                    { value: "new-delhi", label: "New Delhi" },
                    { value: "south-delhi", label: "South Delhi" },
                ],
            },
            {
                value: "maharashtra",
                label: "Maharashtra",
                children: [
                    { value: "mumbai", label: "Mumbai" },
                    { value: "pune", label: "Pune" },
                ],
            },
        ],
    },
    {
        value: "canada",
        label: "Canada",
        children: [
            {
                value: "ontario",
                label: "Ontario",
                children: [
                    { value: "toronto", label: "Toronto" },
                    { value: "ottawa", label: "Ottawa" },
                ],
            },
            {
                value: "british-columbia",
                label: "British Columbia",
                children: [{ value: "vancouver", label: "Vancouver" }],
            },
        ],
    },
    {
        value: "united-states",
        label: "United States",
        children: [
            {
                value: "california",
                label: "California",
                children: [
                    { value: "san-francisco", label: "San Francisco" },
                    { value: "los-angeles", label: "Los Angeles" },
                ],
            },
            {
                value: "new-york",
                label: "New York",
                children: [{ value: "new-york-city", label: "New York City" }],
            },
        ],
    },
];

export default locationOptions;
