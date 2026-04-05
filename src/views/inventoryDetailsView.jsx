import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { font } from "src/theme/metrics"

export function InventroyDetailsView(props){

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
        </View>
        </View>
    )


}

const styles = StyleSheet.create({
        container: {
        backgroundColor: '#08152E',
        padding: 12,
    },
    header: {
        marginBottom: 10,
        marginTop: 10
    },
    title: {
        color: 'white',
        fontSize: 36,
        fontWeight: '700',
    },
    listContainer: {
        flex:1,
        paddingBottom: 8,
    },
    listWrapper: {
        height: '40%', 
    },
    items: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    itemCard: {
        width: '48%',
        backgroundColor: '#102349',
        borderRadius: 12,
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#1E3A6D',
    },
    selectedCard: {
        borderColor: '#60A5FA',
        backgroundColor: '#16305E',
    },
    itemIcon: {
        fontSize: 22,
        marginBottom: 8,
    },
    itemName: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '600',
    },
    itemType: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
    },
    detailsBox: {
        marginTop: 10,
        backgroundColor: '#102349',
        borderRadius: 14,
        padding: 14,
        borderWidth: 1,
        borderColor: '#1E3A6D',
        height: 200
    },
    detailsTop: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    detailsIcon: {
        fontSize: 26,
        marginRight: 10,
    },
    detailsTextWrap: {
        flex: 1,
    },
    detailsName: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
        fontFamily: font.text,
    },
    detailsRarity: {
        color: '#60A5FA',
        fontSize: 12,
        marginTop: 2,
        fontFamily: font.text,
    },
    detailsDescription: {
        color: '#CBD5E1',
        fontSize: 12,
        lineHeight: 18,
        fontFamily: font.text,
    },
    emptyText: {
        color: '#94A3B8',
        fontSize: 12,
    },
    })