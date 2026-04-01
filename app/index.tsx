import { View, Text, Button, StyleSheet } from "react-native"
import { useCounter } from "../store/useCounter"

const Screen = () => {
    const counter = useCounter(state => state)

    const handleIncreaseButton = () => {
        counter.increaseCount()
    }

    const handleDecreaseButton = () => [
        counter.decreaseCount()
    ]

    return(
        <View style={styles.container}>
            <Button
                title="+"
                onPress={handleIncreaseButton}
            />
            <Text style={styles.countText}>Contador: {counter.count}</Text>
            <Button
                title="-"
                onPress={handleDecreaseButton}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    countText: {
        fontSize: 22,
        fontWeight: '500'
    }
})

export default Screen