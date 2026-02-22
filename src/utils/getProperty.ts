const user = { id: 1, name: "Ilya" }


const getProperty = <T extends object, K extends keyof T> (obj: T, key: K): string  => {
 return typeof obj[key]
}

console.log(getProperty(user, 'id'))