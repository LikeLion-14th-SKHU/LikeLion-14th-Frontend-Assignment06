function Card({ name, price, change, type }) {
    const changeColor = type === "loss" ? "text-blue-500" : "text-red-500"

    let priceText = null
    let changeText = null

    if (price) {
        priceText = <span className="block text-sm text-slate-400">{price}</span>
    }

    if (change) {
        changeText = (
            <em className={changeColor}>
                {change}
            </em>
        )
    }

    return (
        <article className="flex justify-between py-3.5">
            <div>
                <strong>{name}</strong>
                {priceText}
            </div>
            {changeText}
        </article>
    )
}

export default Card
