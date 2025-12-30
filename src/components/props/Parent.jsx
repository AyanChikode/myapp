import React from 'react'
import ChildA from './ChildA'

function Parent() {

    function demo() {
        alert("I am Demo Function, from Parent Componenet !!!!");
    };

    return (
        <>
            <h1>Parent Component</h1>
            <hr />
            <ChildA name={"Ayan"} age={20} others={{ hobbies: "Coding" }} pBTN={demo} />
            <hr /><hr />
        </>
    )
}

export default Parent