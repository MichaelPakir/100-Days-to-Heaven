// Transform Data
import { users } from "./users.js"
const capitalize = () => {
  const cap = (str) => str[0].toUpperCase() + str.slice(1).toLowerCase()

  const displayUsers = users.map(({ firstName, lastName, age }) => ({
    fullName: `${cap(firstName)} ${cap(lastName)}`,
    isAdult: age >= 18,
  }))

  return displayUsers
}

console.log(capitalize())
