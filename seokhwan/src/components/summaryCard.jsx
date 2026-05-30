function SummaryCard() {
    return (
        <section className="my-[22px] rounded-lg bg-blue-50 p-[18px]">
            <p className="m-0 text-sm text-slate-400">총 평가금액</p>
            {/* my 는 위아래 margin */}
            <strong className="my-1.5 block text-[28px]">10,000,000원</strong>
            <span className="font-bold text-red-500">오늘 +100,000원</span>
        </section>
    )
}

export default SummaryCard
