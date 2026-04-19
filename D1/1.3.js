// Aggregate with Reduce
import { users } from "./users.js"

const getTotalAge = () => {
  return users.reduce((total, { age }) => total + age, 0)
}

console.log(getTotalAge())

const getAgeGroups = () => {
  return users.reduce((groups, { age }) => {
    const decade = Math.floor(age / 10) * 10
    groups[decade] = (groups[decade] || 0) + 1
    return groups
  }, {})
}

console.log(getAgeGroups())
