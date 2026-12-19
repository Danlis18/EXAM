export const formatStatus = (status) => {
    if (!status) {
        return "Даних тут немає";
    }

    switch (status.toLowerCase()) {
        case "alive":
            return "Живий";
        case "dead":
            return "Мертвий";
        case "unknown":
            return "Невідомо";
        default:
            return "Даних тут немає";
    }
};
