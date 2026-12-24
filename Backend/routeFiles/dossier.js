export default function myFolder(title)
    {
        return title
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .split(/[^a-zA-Z0-9]+/)
            .filter(Boolean)
            .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
            .join("");
    }