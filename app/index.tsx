import { View, Text, StyleSheet } from "react-native"

const Screen = () => {
    return(
        <View style={styles.container}>
            <Text>Zustand</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})

export default Screen 