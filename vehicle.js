// Default Export
export default class Vehicle{
    constructor (owner){
        this.owner  = owner
    }
    fetchOwner(){
        return this.owner;
    }
    }
    const cars = new Vehicle('Amaka')
console.log(cars.fetchOwner())
    export const no_of_cars =20
    const avg= `The average number of cars is ${no_of_cars}`
    console.log(`${avg} The owner of the cars is ${cars.fetchOwner()}`)