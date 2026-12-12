import type { Recipe, RecipesResponse } from '../data/receita'

const RECIPES_URL = 'https://dummyjson.com/recipes?limit=12'

export async function getRecipes(): Promise<Recipe[]> {
  const response = await fetch(RECIPES_URL)

  if (!response.ok) {
    throw new Error(`Não foi possível carregar as receitas (${response.status}).`)
  }

  const data: RecipesResponse = await response.json()
  return data.recipes
}
