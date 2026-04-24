import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { font } from "src/theme/metrics.js"
import { useTheme } from "../theme/ThemeContext"
import { getInventoryStyles } from '../theme/viewStyles';


export function InventoryView(props) {

    const [selectedItem, setSelectedItem] = useState(null);

    const { colors } = useTheme()       
    const styles = getInventoryStyles(colors)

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