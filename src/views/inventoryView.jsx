import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { font } from "src/theme/metrics.js"


export function InventoryView(props) {

    const [selectedItem, setSelectedItem] = useState(null);

    function onItemPress(item){
        props.onSelect(item);
    }

    function renderItemsCB(item){
        const isSelected = selectedItem?.id === item.id;

            return (
              <Pressable
                key={item.id}
                style={[styles.itemCard, isSelected && styles.selectedCard]}
                onPress={()=> onItemPress(item)}
              >
                <Text style={styles.itemIcon}>{item.icon}</Text>
                <Text style={styles.itemName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.itemType}>{item.type}</Text>
              </Pressable>
            );
    }
    
    return(
        <ScrollView contentContainerStyle={styles.listContainer}>
        <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>Collected Items</Text>
        </View>
        <ScrollView>
        <View style={styles.listWrapper}>
            <View style={styles.items}>
            {props.rewords.map(renderItemsCB)}
            </View>
        </View>
        </ScrollView>
        </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
        container: {
        flex: 1,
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
        fontFamily: font.title,
    },
    listContainer: {
        flex:1,
        paddingBottom: 8,
        backgroundColor: '#08152E',
    },
    listWrapper: {
        height: '100%', 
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
        fontFamily: font.text,
    },
    itemType: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
        fontFamily: font.text,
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
    },
    detailsRarity: {
        color: '#60A5FA',
        fontSize: 12,
        marginTop: 2,
    },
    detailsDescription: {
        color: '#CBD5E1',
        fontSize: 12,
        lineHeight: 18,
    },
    emptyText: {
        color: '#94A3B8',
        fontSize: 12,
    },
    })

    /**
     *         <View style={styles.detailsBox}>
                {selectedItem ? (
                <>
                    <View style={styles.detailsTop}>
                    <Text style={styles.detailsIcon}>{selectedItem.icon}</Text>
                    <View style={styles.detailsTextWrap}>
                        <Text style={styles.detailsName}>{selectedItem.name}</Text>
                        <Text style={styles.detailsRarity}>{selectedItem.rarity}</Text>
                    </View>
                    </View>

                    <Text style={styles.detailsDescription}>
                    {selectedItem.description}
                    </Text>
                </>
                ) : (
                <Text style={styles.emptyText}>Select an item to see its details</Text>
                )}
            </View>
     */