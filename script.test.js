const { cap, reverse, calculator, caesarCipher, analyzeArray } = require("./script.js")



it('Capitalise',()=>{
    expect(cap('amazon')).toEqual('Amazon')
})



it('Reverse',()=>{
    expect(reverse('Hello')).toEqual('olleH')
})



it('Calculator Add',()=>{
    expect(calculator.add(1,2)).toBe(3)
})
it('Calculator Substract',()=>{
    expect(calculator.substract(1,2)).toBe(-1)
})
it('Calculator Multiple',()=>{
    expect(calculator.multiple(4,3)).toBe(12)
})
it('Calculator Devide',()=>{
    expect(calculator.divide(10,2)).toBe(5.0)
})



it('Caesar Cipher',()=>{
    expect(caesarCipher('abc',2)).toBe('cde')
})
it('Caesar Cipher',()=>{
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})
it('Caesar Cipher',()=>{
    expect(caesarCipher('yz',3)).toBe('bc')
})
it('Caesar Cipher',()=>{
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})


it('Analyze Array',()=>{
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({ average: 4, min: 1, max: 8, length: 6})
})