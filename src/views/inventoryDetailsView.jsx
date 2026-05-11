import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { font } from "src/theme/metrics"
import { useTheme } from "../theme/ThemeContext"
import { getInventoryDetailsStyles } from '../theme/viewStyles';

export function InventroyDetailsView(props){

    const { colors } = useTheme()
    const styles = getInventoryDetailsStyles(colors)

    return (
        <View style={styles.container}>
        <View style={styles.detailsBox}>
                    <View style={styles.detailsTop}>
                    <Text style={styles.detailsIcon}>{props.currentItem.icon}</Text>
                    <View style={styles.detailsTextWrap}>
                        <Text style={styles.detailsName}>{props.currentItem.name}</Text>
                        <Text style={styles.detailsRarity}>{props.currentItem.rarity}</Text>
                    </View>
                    </View>

                    <Text style={styles.detailsDescription}>
                    {props.currentItem.description}
                    </Text>

                    {props.OnUse ? (
                      <Pressable style={styles.useButton} onPress={props.OnUse}>
                        <Text style={styles.useButtonText}>Use</Text>
                      </Pressable>
                    ) : null}
        </View>
        </View>
    )


}
