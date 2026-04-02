function fibs(n) {
    const theResultArray = [];

    if(n === 1) {
        theResultArray.push(1);
    } else if(n === 2) {
        theResultArray.push(1);
        theResultArray.push(1);
    } else {
        theResultArray.push(1);
        theResultArray.push(1); 
        for(let i = 3; i <= n; i++) {           
            const theNewNum = theResultArray[i - 2] + theResultArray[i - 3];
            theResultArray.push(theNewNum);
        }
    }
    return theResultArray;
}


function fibsRec(n) {
    if(n === 1) {
        return [1];
    } else if(n === 2) {
        return [1, 1];
    } else {
        const thePreviousArray = fibsRec(n - 1);
        const theNewNum = thePreviousArray[thePreviousArray.length - 1] + thePreviousArray[thePreviousArray.length - 2];
        thePreviousArray.push(theNewNum);
        return thePreviousArray;
    }
}


export {fibs, fibsRec};