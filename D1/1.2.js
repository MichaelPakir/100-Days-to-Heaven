// Filter & Find
import { users } from "./users.js"

const getAdults = () => {
  const adults = users.filter(({ age }) => age >= 30)
  return adults
}

const findTheo = () => {
  const tBag = users.find(({ id }) => id === 2)
  return tBag
}

const checkMike = () => {
  const myk = users.some(
    ({ lastName }) => lastName.toLowerCase() === "ehrmantraut",
  )
  return myk
}

console.log({ adults: getAdults(), theo: findTheo(), mike: checkMike() })
