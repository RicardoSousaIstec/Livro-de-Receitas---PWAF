import type { Recipe } from "./receita";
import type { ReceitasFavoritas } from "./receitafavorita";
import { receitasfavoritas } from "./receitafavorita";

export type Lista = {
    nome: string,
    favoritos: ReceitasFavoritas[];
    receitascriadas: Recipe[]
}

export const perfil: Lista = {
    nome: "Martim",
    favoritos: receitasfavoritas,
    receitascriadas: []
}