const { cap, reverse } = require("./script.js")

it('Capitalise',()=>{
    expect(cap('amazon')).toEqual('Amazon')
})

it('Reverse',()=>{
    expect(reverse('Hello')).toEqual('olleH')
})