export type CounterStoreType = {
    count: number,
    increaseCount: () => void,
    decreaseCount: () => void,
    setCount: (newCount: number) => void
}