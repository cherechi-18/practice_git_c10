// Named Export
export let myVariable =42;
export const vat =7.2;
 export function amount (){
    return 1000;
}
export class Payment {
    fetchPayer(cash){
        const balance =amount();
        return cash*balance
    }
}

