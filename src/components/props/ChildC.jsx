import React from 'react'

function ChildC(props) {
    return (
        <>
            <h1>ChildC Component</h1>

            <h1>{props.name}</h1>

            <button onClick={props.BBTN}>Submit</button>
        </>
    )
}

export default ChildC;