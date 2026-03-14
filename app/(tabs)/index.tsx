import { Button } from "@expo/ui/jetpack-compose";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index(){
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={{uri: "https://placehold.co/100x100/00cc66/FFF"}} />
            <Text>Hello World!</Text>
            <Link style={styles.link} href={'/about'}>Learn more &raquo; </Link>
            <Button onPress={() => router.push("/about") }>
                <Text>Navigate</Text>
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        alignItems: "center",
        justifyContent: "center"
    },
    link: {
        color: 'blue',
        textDecorationLine: 'underline' 
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: '25%'
    }
});