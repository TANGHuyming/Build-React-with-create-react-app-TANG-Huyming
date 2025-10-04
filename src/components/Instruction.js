function Instruction({props}) {
    const listOfInstructions = [...props];

    return(
        <ol>
            {
                listOfInstructions.map((instructions, index) => {
                    return <li key={index}>{instructions}</li>
                })
            }
        </ol>
    );
}

export default Instruction;