import Card from "../components/Card"
import useRegret from "../hooks/useRegret"

function Regret() {
    const { stocks } = useRegret()

    return (
        <section className="mt-6 flex flex-col gap-3">
            <p className="m-0 text-sm text-slate-400">살걸 그랬던 종목</p>
            <h2 className="m-0 text-xl font-bold">후회가 남는 종목</h2>
            <div className="flex flex-col">
                {stocks.map((stock) => (
                    <Card
                        key={stock.id}
                        name={stock.name}
                    />
                ))}
            </div>
        </section>
    )
}

export default Regret
