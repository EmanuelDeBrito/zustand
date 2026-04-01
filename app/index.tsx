import { View, Text, StyleSheet } from "react-native"
import { useCounter } from "../store/useCounter"

const Screen = () => {
    const count = useCounter(state => state.count)

    return(
        <View style={styles.container}>
            <Text style={styles.countText}>Contador: {count}</Text>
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