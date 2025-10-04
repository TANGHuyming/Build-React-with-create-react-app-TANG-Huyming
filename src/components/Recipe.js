import IngredientsList from "./IngredientsList";
import Instruction from "./Instruction";

function Recipe({props}) {
    const {name, ingredients, steps} = props;

    return(
        <div>
            <h2> {name} </h2>
            <IngredientsList props={ingredients}/>
            <Instruction props={steps}/>
        </div>
    ); 
}

export default Recipe;