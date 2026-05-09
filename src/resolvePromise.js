import { runInAction } from "mobx";

export function resolvePromise(prms, promiseState) {
    runInAction(() => {
        promiseState.promise = prms;
        promiseState.data = null;
        promiseState.error = null;
    })
    if (!prms) return;

    prms.then(promiseDataACB).catch(promiseErrorACB);
    
    function promiseDataACB(data) {
        if (promiseState.promise !== prms) return;
        runInAction(() => {
            promiseState.data = data;
        })
    }

    function promiseErrorACB(error) {
        if (promiseState.promise !== prms) return;
        runInAction(() => {
            promiseState.error = error;
        })
    }
}