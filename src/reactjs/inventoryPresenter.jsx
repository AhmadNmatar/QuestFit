import { InventroyDetailsView } from "../views/inventoryDetailsView";
import {InventoryView} from "../views/inventoryView";
import React, { useState, useEffect } from 'react';
import { Text, View } from 'react-native';
import { observer } from 'mobx-react-lite';
import { useTheme } from "../theme/ThemeContext";
import { getToastStyles } from '../theme/viewStyles';

const InventoryPresenter = observer(
  function(props){
    const { colors } = useTheme();
    const styles = getToastStyles(colors);
    const [selectedItem, setSelectedItem] = useState(null);

    function setCurrentItemACB(item){
        setSelectedItem(item)
    }

    function useItemACB(){
        props.model.useItemCB(selectedItem.id)
        setSelectedItem(null);
    }

    useEffect(function completionToastEffect() {
      if (!props.model.completionToast) {
        return undefined;
      }

      const clearTimer = setTimeout(function clearCompletionToastTimerCB() {
        props.model.clearCompletionToastCB();
      }, 4000);

      return function cleanupCompletionToastTimerCB() {
        clearTimeout(clearTimer);
      };
    }, [props.model, props.model.completionToast?.id]);

    return(
    <>
        <InventoryView rewords={props.model.inventory} onSelect={setCurrentItemACB}/>
        {selectedItem ? <InventroyDetailsView currentItem={selectedItem} OnUse={useItemACB}/> : null}
        {renderCompletionToast()}
    </>
    )

    function renderCompletionToast() {
      if (!props.model.completionToast) {
        return null;
      }

      return (
        <View pointerEvents="none" style={styles.toastCard}>
          <Text style={styles.toastTitle}>{props.model.completionToast.title}</Text>
          <Text style={styles.toastQuest}>{props.model.completionToast.task}</Text>
          <Text style={styles.toastText}>{props.model.completionToast.message}</Text>
        </View>
      );
    }
  }
)
export {InventoryPresenter};