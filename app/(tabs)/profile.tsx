import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Profile(){
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{uri: "https://placehold.co/100x100/00cc66/FFF"}} />
            <Text>Hello World!</Text>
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