const dateFormatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
});

const relativeFormatter = new Intl.RelativeTimeFormat(undefined, {
    numeric: "auto",
});

export const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "-" : dateFormatter.format(date);
};

export const formatRelativeTime = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Unknown time";

    const days = Math.round((date.getTime() - Date.now()) / 86_400_000);
    if (Math.abs(days) >= 1) return relativeFormatter.format(days, "day");

    const hours = Math.round((date.getTime() - Date.now()) / 3_600_000);
    if (Math.abs(hours) >= 1) return relativeFormatter.format(hours, "hour");

    const minutes = Math.round((date.getTime() - Date.now()) / 60_000);
    return relativeFormatter.format(minutes, "minute");
};
