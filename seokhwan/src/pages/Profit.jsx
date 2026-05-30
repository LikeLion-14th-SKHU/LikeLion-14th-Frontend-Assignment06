import Card from "../components/Card"
import useProfit from "../hooks/useProfit"

function Profit() {
    const { stocks, total } = useProfit()

    return (
        <section className="mt-6 flex flex-col gap-3">
            <p className="m-0 text-sm text-slate-400">평가손익 {total}</p>
            <h2 className="m-0 text-xl font-bold">수익을 본 종목</h2>
            <div className="flex-col">
                {stocks.map((stock) => (
                    <Card
                        key={stock.id}
                        name={stock.name}
                        price={stock.price}
                        change={stock.change}
                    />
                ))}
            </div>
        </section>
    )
}

export default Profit
