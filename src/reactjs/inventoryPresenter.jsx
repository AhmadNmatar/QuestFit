import {InventoryView} from "../views/inventoryView";

export function InventoryPresenter(props){

    return(
        <InventoryView rewords={props.items}/>
    )
}