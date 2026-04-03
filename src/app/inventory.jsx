import { Text } from "react-native"
import { InventoryPresenter } from "../reactjs/inventoryPresenter"
import {reactiveModel } from "../mobxReactiveModel"



export default function InventoryPage() { 
    
    return <InventoryPresenter model={reactiveModel}/>

}
