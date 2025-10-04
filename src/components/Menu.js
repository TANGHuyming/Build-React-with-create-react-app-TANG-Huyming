import Recipe from "./Recipe.js";

function Menu({props}) {
    const listOfRecipes = [...props];
    console.log(`listOfRecipes:`, listOfRecipes);

    return(
        <div>
            <h1>Delicious Recipes</h1>
            {
                listOfRecipes.map((recipe, index) => {
                    return <Recipe props={recipe} key={index}/>
                })
            }
        </div>
    );
}

export default Menu;