import type { ReceitasFavoritas } from "./receitafavorita";
import { receitasfavoritas } from "./receitafavorita";

export type ReceitaCriada = {
    id: string
    name: string
    ingredients: string[]
    instructions: string[]
    prepTimeMinutes: number
    cookTimeMinutes: number
    servings: number
    image: string
}

export type Lista = {
    nome: string
    favoritos: ReceitasFavoritas[]
    receitasCriadas: ReceitaCriada[]
}

export const perfil: Lista = {
    nome: "Martim",
    favoritos: receitasfavoritas,
    receitasCriadas: []
}