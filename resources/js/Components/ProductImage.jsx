const categoryStyles = {
    Discs: 'from-sky-100 via-white to-blue-100',
    Jerseys: 'from-blue-100 via-slate-50 to-indigo-100',
    Cleats: 'from-slate-100 via-white to-slate-200',
    Accessories: 'from-cyan-50 via-white to-slate-100',
};

const categoryShapes = {
    Discs: 'rounded-full',
    Jerseys: 'rounded-[28%_28%_10%_10%]',
    Cleats: 'rounded-[60%_25%_25%_30%]',
    Accessories: 'rounded-3xl',
};

export default function ProductImage({ product, className = '' }) {
    if (product.image_url) {
        return (
            <div className={`flex h-full w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4 ${className}`}>
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full rounded-[1.25rem] object-contain"
                />
            </div>
        );
    }

    const gradient = categoryStyles[product.category?.name] || categoryStyles.Accessories;
    const shape = categoryShapes[product.category?.name] || categoryShapes.Accessories;

    return (
        <div
            className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${gradient} ${className}`}
        >
            <div className="absolute inset-x-6 bottom-6 top-6 rounded-[1.5rem] border border-white/70 bg-white/30" />
            <div className={`relative h-24 w-24 bg-slate-900 shadow-2xl shadow-slate-300/80 ${shape}`} />
        </div>
    );
}
