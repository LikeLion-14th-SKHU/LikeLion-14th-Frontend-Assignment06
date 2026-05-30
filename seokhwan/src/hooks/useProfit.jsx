function useProfit() {
    const stocks = [
        { id: 1, name: "엔비디아", price: "1,000,000원", change: "+7.3%" },
        { id: 2, name: "에흐르 테스트 시스템즈", price: "600,000원", change: "+15.0%" },
        { id: 3, name: "뉴스케일파워", price: "450,000원", change: "+8.4%" },
    ]

    const total = "+2,050,000원"

    return { stocks, total }
}

export default useProfit
