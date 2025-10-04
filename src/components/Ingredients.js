function Ingredients({props}) {
    const {name, amount, measurement} = props;

    return (
        <li>{name} {amount} {measurement}</li>
    );
}

export default Ingredients;