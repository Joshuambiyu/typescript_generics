const AddToObject = <T>(Obj: T) => {
    return {
        ...Obj, id: 124
    }

}

//usage
const myNewObject = AddToObject({ firstName: 'mumo', lastName: 'mbiyu' })
console.log(myNewObject)