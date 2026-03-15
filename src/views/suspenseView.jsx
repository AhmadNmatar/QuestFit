import { View, Text, StyleSheet } from "react-native"
import { Image } from "expo-image"

// Reacts to promise and handles UI till promise closes.
export function SuspenseView(props) {
    if(!props.promise) return <Text style= {styles.text}>no data</Text>

    if(props.promise && !props.error) {
        return (
            <View>
                <Image 
                    style= {styles.image}
                    source= "https://brfenergi.se/iprog/loading.gif"
                    placeholder= "loading"
                    contentfit= "cover"
                    transition= {1000}
                />
            </View>
        )
    }
    
    return (
        <View>
            <Text style= {styles.text}>{props.error.toString()}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
  image: {
    height: 50,
    width: 50,
  },
  text: {
    margin: 10,
  }
})