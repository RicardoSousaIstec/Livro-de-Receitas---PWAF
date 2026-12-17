
import imagemReceita from '../assets/massa.png'

export type ReceitaCriada = {
    id: number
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
    cargo: string
}

export const perfil: Lista  = {
    nome: "Martim",
    cargo: "Cozinheiro"
}

export const receitas: ReceitaCriada[] = [
    {
    id: 1,
    name: 'Massa com tomate e manjericão',
    ingredients: [
        '200 g de massa',
        '2 tomates maduros',
        '1 dente de alho',
        'Folhas de manjericão',
        'Azeite e sal',
    ],
    instructions: [
        'Coze a massa em água com sal até ficar al dente.',
        'Pica o alho e os tomates e salteia-os numa frigideira com azeite.',
        'Junta a massa escorrida e as folhas de manjericão.',
        'Mistura e serve.',
    ],
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 2,
    image: imagemReceita,
    }
]