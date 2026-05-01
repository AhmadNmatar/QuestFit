import { InventroyDetailsView } from "../views/inventoryDetailsView";
import {InventoryView} from "../views/inventoryView";
import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';

const InventoryPresenter = observer(
  function(props){

       
        const [selectedItem, setSelectedItem] = useState(null);

        function setCurrentItemACB(item){
            setSelectedItem(item)
            //props.model.setCurrentItem(item.id)
        }

    return(
    <>
        <InventoryView rewords={props.model.inventory} onSelect={setCurrentItemACB}/>
        {selectedItem ? <InventroyDetailsView currentItem={selectedItem}/> : null}
    </>
    )
  }
)
export {InventoryPresenter};