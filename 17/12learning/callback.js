function customfilter(numbers,callback){
    const result =[];

    for(let i=0;i < numbers.length;i++){
        if(callback(numbers[i]) === true){
            result.push(numbers[i])

        }
    }
    return result;

}

const mynumbers=[10,20,30,40,50];
const filter =customfilter(mynumbers,(num)=> num > 25);


console.log(filter)
