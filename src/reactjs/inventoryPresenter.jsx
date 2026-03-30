import { InventroyDetailsView } from "../views/inventoryDetailsView";
import {InventoryView} from "../views/inventoryView";
import React, { useState } from 'react';


export function InventoryPresenter(props){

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

        function setCurrentItemACB(item){
            setSelectedItem(item)
            //props.model.setCurrentItem(item.id)
        }

    return(
    <>
        <InventoryView rewords={mockItems} onSelect={setCurrentItemACB}/>
        {selectedItem ? <InventroyDetailsView currentItem={selectedItem}/> : null}
    </>
    )
}