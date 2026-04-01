import { create } from "zustand"
import { CounterStoreType } from "../type/counterStoreType"

export const useCounter = create<CounterStoreType>((set) => ({
    count: 0,
    increaseCount: () => set(state => ({ count: state.count + 1 })),
    decreaseCount: () => set(state => ({ count: state.count - 1 })),
    setCount: (newCount: number) => set(() => ({ count: newCount }))
}))