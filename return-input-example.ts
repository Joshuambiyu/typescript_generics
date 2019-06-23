const getInput = <T>(input: T) => {
    return [input]
}

//ussage

let return_string = getInput<string>("boy")
let return_number = getInput<number>(5)
let return_object = getInput<{ firstName: string; lastName: string }>({ firstName: 'Joshua', lastName: "mumo" })
console.log(` string in array: ${return_string}, number in array: ${return_number}, object in array: ${return_object}`)