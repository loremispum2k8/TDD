function cap(string){
        string = string.split('')
        string[0] = string[0].toUpperCase()
        string = string.join('')
        return string
}
function reverse(string){
        return string.split('').reverse().join('')
}
module.exports = { cap, reverse };