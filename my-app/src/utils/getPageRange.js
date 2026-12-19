export const getPageRange = (current, total) => {
    return {
        prev: Math.max(current - 1, 1),
        next: Math.min(current + 1, total),
        isFirst: current <= 1,
        isLast: current >= total,
    };
};