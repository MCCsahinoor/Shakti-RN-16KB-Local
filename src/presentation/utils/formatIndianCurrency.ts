export const formatIndianCurrency = (amount: number | string) => {
    const num = Number(amount);
    if (amount === null || amount === undefined) return '0.00';
    if (isNaN(num)) return "0.00";
    return `${new Intl.NumberFormat("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(amount))}`;
};