import { ActivityIndicator, StyleSheet, TextInput, View } from "react-native";

export default function About(){
    return (
        <View style={styles.container}>
            <ActivityIndicator size={'large'} />
            <TextInput placeholder="Email address"/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        alignItems: "center",
        justifyContent: "center"
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: '25%'
    }
});