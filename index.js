// Single Named Import
import {vat} from "./activate.js"
import { Payment } from "./activate.js"    
console.log(vat)
import {amount} from "./activate.js"
const funds = new Payment();
console.log(funds.fetchPayer(200));
console.log(funds.fetchPayer(10))
console.log(amount())

import { sayGoodbye, sayHello } from './our_modules/app.js';

// Bulk Named Import
import { bookName ,bookValue } from "./book.js";
import { bookAge, bookQuality } from "./book.js";
console.log(`The book's age is ${bookAge} years since publising date \
and its readers ratings are: ${bookQuality}`)

// Default Import merged with named export
import {default as schoolDetails} from './school.js' // import default of an export default
import SpecificVehicle, {no_of_cars} from "./vehicle.js"// import of an export default  with named import
const toyotaCamry = new SpecificVehicle ("Ayokunle.") 
console.log(toyotaCamry.fetchOwner())
console.log(no_of_cars)
console.log(schoolDetails)
// Absolute URl of the current module file
console.log(import.meta.url)

// Alias with Named Export
import { vat as foodVat, tipple, foodClass,foodName,foodValue } from "./food.js";
console.log(tipple)
console.log(foodVat)
console.log(foodClass)
console.log(foodValue)
console.log(foodName)

// TOGETHER IMPORT OR IMPORT * (ALL) WITH ALIAS
import * as  schoolImport from  "./school.js"
console.log(schoolImport.studentGpa)
console.log(schoolImport.studentClass)
console.log(schoolImport.studentName)

// IMPORT A RE-EXPORT WITH ALIAS *
 import { mathUtils } from "./school.js";
 console.log(mathUtils.add(10,20));
 console.log(mathUtils.multiply(30,80))
 // IMPORTING A RE-EXPORT WITHOUT ALIAS
 import { payments,invoices } from "./our_modules/index.js";
 import {default as schoolInfo } from "./our_modules/index.js" ;
console.log(payments());
console.log(invoices())
console.log(schoolInfo)

// import() - Dynamic import (lazy loading) : It is always loaded  last into the console
import("./our_modules/index.js" ).then((hack)=>{
console.log(hack.payments());
console.log(hack.invoices());
})

//   await import()- Dynamic Import with await 
async function loadModule(){
 const module = await import ('./our_modules/init.js ');
 console.log(module.sayHello('Prosper'))
 console.log(module.sayGoodbye('Faith'))
}

loadModule()

// top-level await : Using await at the top-level of a module
 const modular = await import ('./our_modules/init.js')
 console.log(modular.sayGoodbye('Peace'))


 function fetchfromVodaFone() {
    return 1
 }
 
// Syntax of a try catch block inside a fuction
function riskyOperation(){
 try{
    const result =  fetchfromVodaFone();
    return result;
 } catch (error){
    console.error(error.message);
    // throw new Error('Operation failed'); explodes the whole codebase
}finally{
    console.log("It's really a risky Operation.")
}
}
console.log(riskyOperation())
console.log ('we are still running')

// Error is acknowledged but not logged and does not blow up the codebase
try{
    fetchFromMtn();
}catch{
    console.log('No service')
}
console.log ('Change your Internet access')

// The error is logged but does not blow up the codebase (both error message and loctation of error is showed)
try{
    fetchFromGlo();
} catch(error){
console.log(error);
}
console.log('No network access')

// only the human readable error ia dispalyed (error type)
try{
    fetchFromAirtel();
} catch(error){
console.log(error.message);
}
console.log('No network access')
// it shows only errror location
try{
    fetchFromEtisalat();
} catch(error){
console.log(error.stack);
}
console.log('No network access')

const promise = new Promise ((resolve,reject) => {
    if (false){
        resolve ('Success');
    } else {
        reject ('Failed');
    }
});

promise
     .then((result)=>{
        console.log(result)
     })
    .catch((error)=>{
        console.log(error)
    })
    console.log('We are still running');

    // An array of Promises
    const results = await Promise.all(
        [
            fetchfromVodaFone(),
            sayHello("Gregory"),
            sayGoodbye("Matthias"),
        ]
    )
    console.log(results)
// shorter syntax for promises
    const together = await [fetchfromVodaFone(),sayHello("Gregor"),sayGoodbye("Mene")]
    console.log(together)

    // syntax for timer and automatic interval in node.js
    setTimeout (()=> {console.log('Results would soon be released')}, 2000) // 1000milliseconds = 1 sec
    setInterval (()=> {console.log('Results would soon be released')}, 2000)