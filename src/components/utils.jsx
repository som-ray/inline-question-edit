export const formatText = (text) =>
    text.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());