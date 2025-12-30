

import React from 'react'
import ChildB from './ChildB';

function ChildA(props) {
    return (
        <>
            <h1>ChildA Component</h1>
            <h1 style={{color: "red"}}>My name is : {props.name}</h1>
            {/* <h1>My age is : {props.age}</h1> */}

            {/* <h1>{props.others.hobbies}</h1> */}

            <hr />
            <ChildB name={props.name} ABTN={props.pBTN}/>
        </>
    )
}

export default ChildA;