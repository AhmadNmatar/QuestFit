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

    const mockItems = [
    {
        id: '1',
        name: 'Runner Boots',
        icon: '🥾',
        type: 'Boots',
        rarity: 'Rare',
        description: 'Lightweight boots that improve step quest rewards.',
    },
    {
        id: '2',
        name: 'Iron Sword',
        icon: '⚔️',
        type: 'Weapon',
        rarity: 'Common',
        description: 'A basic sword earned from strength quests.',
    },
    {
        id: '3',
        name: 'Chestplate',
        icon: '🛡️',
        type: 'Armor',
        rarity: 'Epic',
        description: 'Heavy armor gained by completing defense challenges.',
    },
    {
        id: '4',
        name: 'Storm Ring',
        icon: '💍',
        type: 'Artifact',
        rarity: 'Legendary',
        description: 'A magical ring rewarded from weather-based quests.',
    },
      {
    id: '5',
    name: "Ranger's Bow",
    icon: '🏹',
    type: 'Weapon',
    rarity: 'Rare',
    description: 'A precise bow awarded for completing long-distance running quests.',
  },
  {
    id: '6',
    name: 'Energy Potion',
    icon: '🧪',
    type: 'Consumable',
    rarity: 'Common',
    description: 'Restores energy and allows skipping one failed quest penalty.',
  },
  {
    id: '7',
    name: 'Golden Medal',
    icon: '🏅',
    type: 'Achievement',
    rarity: 'Epic',
    description: 'Earned after maintaining a long workout streak.',
  },
  {
    id: '8',
    name: "Hero's Cup",
    icon: '🏆',
    type: 'Achievement',
    rarity: 'Legendary',
    description: 'Awarded for completing the hardest quests consistently.',
  },
        {
    id: '9',
    name: "Ranger's Bow",
    icon: '🏹',
    type: 'Weapon',
    rarity: 'Rare',
    description: 'A precise bow awarded for completing long-distance running quests.',
  },
  {
    id: '10',
    name: 'Energy Potion',
    icon: '🧪',
    type: 'Consumable',
    rarity: 'Common',
    description: 'Restores energy and allows skipping one failed quest penalty.',
  },
  {
    id: '11',
    name: 'Golden Medal',
    icon: '🏅',
    type: 'Achievement',
    rarity: 'Epic',
    description: 'Earned after maintaining a long workout streak.',
  },
  {
    id: '12',
    name: "Hero's Cup",
    icon: '🏆',
    type: 'Achievement',
    rarity: 'Legendary',
    description: 'Awarded for completing the hardest quests consistently.',
  },
    ];

    const [selectedItem, setSelectedItem] = useState(null);

    function renderItemsCB(item){
        const isSelected = selectedItem?.id === item.id;

            return (
              <Pressable
                key={item.id}
                style={[styles.itemCard, isSelected && styles.selectedCard]}
                onPress={() => setSelectedItem(item)}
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
        <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>Collected Items</Text>
        </View>
        <View style={styles.listWrapper}>
        <ScrollView contentContainerStyle={styles.listContainer}>
            <View style={styles.items}>
            {mockItems.map(renderItemsCB) /** props.rewords.map(renderItemsCB) */}
            </View>
        </ScrollView>
        </View >
        <View style={styles.header}>
            <Text style={styles.title}>Details</Text>
        </View>
        <View style={styles.detailsBox}>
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
        </View>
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
        fontFamily: font.family,
    },
    listContainer: {
        flex:1,
        paddingBottom: 8,
    },
    listWrapper: {
        height: 400, 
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