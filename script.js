function cap(string){
        string = string.split('')
        string[0] = string[0].toUpperCase()
        string = string.join('')
        return string
}

function reverse(string){
        return string.split('').reverse().join('')
}

let calculator = {
        "add": (a,b)=>{
                return a + b;
        },
        "substract":(a,b)=>{
                return a - b;
        },
        "divide":(a,b)=>{
                return (a / b);
        },
        "multiple":(a,b)=>{
                return a * b;
        }
}

function caesarCipher(string,shift){
        let encMsg = '';
        let alph = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']

        arr = string.split('');
        for(letter of arr){
                let letterFound = false
                let smallerOrBigger = alph.length-1 - alph.indexOf(letter.toLowerCase())

                if(alph.indexOf(letter.toLowerCase()) !== -1){
                        letterFound = true;
                }

                if(!letterFound){
                        encMsg += letter;
                }

                if(smallerOrBigger < shift && letterFound){
                        if(letter === letter.toUpperCase()){
                                encMsg += (alph[shift - (smallerOrBigger) - 1 ]).toUpperCase();
                        }
                        else{
                                encMsg += alph[shift - (smallerOrBigger) - 1 ];
                        }
                }
                else if(smallerOrBigger >= shift && letterFound){
                        if(letter === letter.toUpperCase()){
                                encMsg += (alph[ alph.indexOf(letter.toLowerCase()) + shift ]).toUpperCase();
                        }
                        else{
                                encMsg += alph[ alph.indexOf(letter.toLowerCase()) + shift ];
                        }
                }
        }
        return encMsg;

}

function analyzeArray(arr){
        let sum = arr.reduce((sum,item)=>sum+item,0)

        let average = sum / arr.length
        let min = Math.min(...arr)
        let max = Math.max(...arr)
        let length = arr.length
        
        return {
                average,
                min,
                max,
                length
        }
}

module.exports = { cap, reverse, calculator, caesarCipher, analyzeArray};