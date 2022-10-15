import { Injectable, Pipe, PipeTransform } from '@angular/core';

export type SortOrder = 'asc' | 'desc';

@Injectable()
@Pipe({
  name: 'sort',
})
export class SortPipe implements PipeTransform {
  transform(value: any[], sortOrder: SortOrder | string = 'asc', sortKey?: string): any {
    sortOrder = sortOrder && (sortOrder.toLowerCase() as any);
    console.log("Printing sort key",sortOrder)
    if (!value || (sortOrder !== 'asc' && sortOrder !== 'desc')) return value;

    let numberArray = [];
    let stringArray = [];

    if (!sortKey) {
      numberArray = value.filter(item => typeof item === 'number').sort();
      stringArray = value.filter(item => typeof item === 'string').sort();
    } else {
      
      numberArray = value.filter(item => typeof item[sortKey] === 'number').sort((a, b) => a[sortKey] - b[sortKey]);
      console.log("Printing String Array 1",numberArray)
      // return false;
      stringArray = value
      .filter(item => typeof item[sortKey] === 'string')
      .sort((a, b) => {
        if (a[sortKey] < b[sortKey]) return -1;
        else if (a[sortKey] > b[sortKey]) return 1;
        else return 0;
      });
      console.log("Printing String Array 2",stringArray)
    }
    const sorted = numberArray.concat(stringArray);
    console.log("Printing sorted details",sorted)
    // return false;

    //OLD CODE 
    // return sortOrder === 'asc' ? sorted : sorted.reverse();
    
    //WORKING HARI
    return sortOrder === 'asc' ? sorted : sorted;
  }
  // groupByLocations(locationKey,location,value){
  //   var tempassigned = [];
  //   console.log("Printing grouoKey",locationKey)
  //   if(locationKey == 'shoot'){
  //       console.log("Printing value",value)
  //       value.forEach(element => {
  //         console.log("Printing element.setting",element.setting.toLowerCase())
  //         console.log("Printing element.setting2",location)
  //         if(element.setting.toLowerCase() == location){
  //           console.log("Printintu",true)
  //           tempassigned.push(element);
  //         }
  //       });
  //   }else if(locationKey == 'story'){
  //     console.log("Printing value",value)
  //     // console.log("Printing value",location)
  //     value.forEach(element => {
  //       console.log("Printing element.setting",element.setting.toLowerCase())
  //       console.log("Printing element.setting2",location)
  //       if(element.setting.toLowerCase() == location){
  //         console.log("Printintu",true)
  //         tempassigned.push(element);
  //       }
  //     });
  //     return tempassigned;
  //   }
  // }
}
