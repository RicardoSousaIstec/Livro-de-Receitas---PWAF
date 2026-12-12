import type { Recipe } from '../data/receita'

type RecipeCardProps = {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <img className="recipe-card__image" src={recipe.image} alt={recipe.name} />

      <div className="recipe-card__content">
        <header className="recipe-card__header">
          <h2>{recipe.name}</h2>
          <p className="recipe-card__time">
            Preparação: {recipe.prepTimeMinutes} min
            {' · '}
            Cozedura: {recipe.cookTimeMinutes} min
          </p>
        </header>

        <section className="recipe-card__section">
          <h3>Ingredientes</h3>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${recipe.id}-ingredient-${index}`}>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section className="recipe-card__section">
          <h3>Instruções</h3>
          <ol>
            {recipe.instructions.map((instruction, index) => (
              <li key={`${recipe.id}-${index}`}>{instruction}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}

export default RecipeCard
