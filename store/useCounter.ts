import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { CounterStoreType } from "../type/counterStoreType"

export const useCounter = create<CounterStoreType>()(persist(
    (set) => ({
        count: 0,
        increaseCount: () => set(state => ({ count: state.count + 1 })),
        decreaseCount: () => set(state => ({ count: state.count - 1 })),
        setCount: (newCount: number) => set(() => ({ count: newCount }))
    }),
    {
        name: 'counter',
        storage: createJSONStorage(() => AsyncStorage)
    }
))