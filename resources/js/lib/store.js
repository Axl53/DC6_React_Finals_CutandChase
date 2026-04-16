export const formatCurrency = (value) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 0,
    }).format(value || 0);

export const statusClasses = {
    active: 'bg-lime-100 text-lime-700',
    inactive: 'bg-slate-200 text-slate-700',
    pending: 'bg-amber-100 text-amber-700',
    paid: 'bg-emerald-100 text-emerald-700',
    shipped: 'bg-sky-100 text-sky-700',
    completed: 'bg-emerald-100 text-emerald-700',
};

export const paymentLabels = {
    cod: 'Cash on Delivery',
    bank_transfer: 'Bank Transfer',
};
