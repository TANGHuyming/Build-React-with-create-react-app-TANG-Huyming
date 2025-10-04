import Ingredients from './Ingredients.js'
import React from 'react';

function IngredientsList({props}) {
    const listOfIngredients = [...props]

    return(
        <ul>
            {
                listOfIngredients.map((ingredientList, index) => {
                    return <Ingredients props={ingredientList} key={index}/>
                })
            }
        </ul>
    );
}

export default IngredientsList;