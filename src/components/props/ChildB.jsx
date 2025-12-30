import React from 'react'
import ChildC from './ChildC';

function ChildB(props) {
    return (
        <>
            <h1>ChildB Component</h1>
            <h1>{props.name}</h1>

            <hr />
            <ChildC name={props.name} BBTN={props.ABTN}/>
        </>
    )
}

export default ChildB;