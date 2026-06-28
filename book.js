export let bookName = "Cinderella"
export function bookValue (name=bookName){
    return  `the price of the book ${name} is $100`
}
 console.log(bookValue())
 import { myVariable } from "./activate.js"
 console.log (myVariable)

 const bookAge= 30
 let bookQuality = '5 star rating'
// Bulk Export
 export {
    bookAge,
    bookQuality
 }