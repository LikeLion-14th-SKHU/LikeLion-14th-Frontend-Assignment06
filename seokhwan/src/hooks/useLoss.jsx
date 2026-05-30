function useLoss() {
    const stocks = [
        { id: 1, name: "삼성전자", price: "200,000원", change: "-6.1%" },
        { id: 2, name: "애플", price: "100,000원", change: "-2.9%" },
        { id: 3, name: "코스트코", price: "300,000원", change: "-5.6%" },
    ]

    const total = "-600,000원"

    return { stocks, total }
}

export default useLoss
