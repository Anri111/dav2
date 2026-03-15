import fetch from "node-fetch"
import fs from "fs"
import moment from "moment"



async function getRecipes(){

    const res = await fetch("https://dummyjson.com/recipes")
    const data = await res.json()

    const recipes = data.recipes.map(recipe => ({
        name: recipe.name,
        ingredients: recipe.ingredients,
        prepTimeMinutes: recipe.prepTimeMinutes,
        rating: recipe.rating
    }))

    fs.writeFileSync("recipes.json", JSON.stringify(recipes, null, 2))

    console.log("recipes.json created")
}



async function getUsers(){

    const res = await fetch("https://dummyjson.com/users")
    const data = await res.json()

    const users = data.users.map(user => ({
        id: user.id,
        fullName: `${user.firstName} ${user.lastName}`,
        email: user.email,
        birthDate: moment(user.birthDate).format("YYYY-MM-DD"),
        country: user.address.country
    }))

    fs.writeFileSync("users.json", JSON.stringify(users, null, 2))

    console.log("users.json created")
}


await getRecipes()
await getUsers()