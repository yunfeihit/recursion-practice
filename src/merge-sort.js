function splitArray(array) {
    const theBreakPoint = array.length % 2 === 0 
        ? array.length / 2
        : (array.length -1) / 2;

    const theLeftPart = array.slice(0, theBreakPoint);
    const theRightPart = array.slice(theBreakPoint);

    return {theLeftPart, theRightPart};
}

function compareAndMerge(array1, array2, callBackCompareMethod) {
    const theResultArray = [];

    let i = 0;
    let j = 0;

    while(i < array1.length && j < array2.length) {
        let theNewItem;        
        if(callBackCompareMethod(array1[i], array2[j])) {
            theNewItem = array1[i];
            i++;
        } else {
            theNewItem = array2[j];
            j++;
        }
        theResultArray.push(theNewItem);
    }

    if(i < array1.length) {
        theResultArray.push(...array1.slice(i));
    } else if(j < array2.length) {
        theResultArray.push(...array2.slice(j));
    }

    return theResultArray;
}

function mergeSort(array) {

    if(array.length === 0) {
        return [];
    } else if(array.length === 1) {
        return array;
    } else {

        const {theLeftPart, theRightPart} = splitArray(array);

        const theSortedLeftPart = mergeSort(theLeftPart);
        const theSortedRightPart = mergeSort(theRightPart);

        //define the callbackCompareMethod to find which is bigger
        const isFirstBigger = (a, b) => a > b ? false : true;

        return compareAndMerge(theSortedLeftPart, theSortedRightPart, isFirstBigger)
    }
}


export {mergeSort};