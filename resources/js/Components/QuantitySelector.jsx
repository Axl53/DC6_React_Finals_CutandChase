export default function QuantitySelector({
    quantity,
    onDecrease,
    onIncrease,
    min = 1,
    max = 99,
}) {
    return (
        <div className="inline-flex items-center gap-4 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
            <button type="button" onClick={onDecrease} disabled={quantity <= min}>
                -
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={onIncrease} disabled={quantity >= max}>
                +
            </button>
        </div>
    );
}
