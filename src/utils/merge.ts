const mergeObjects = <T extends object, U extends object> (firstObject: T, secondObject: U) : T & U => {
    return {...firstObject, ...secondObject}
}