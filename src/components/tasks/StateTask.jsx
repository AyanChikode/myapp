import React, { useState } from 'react'

function StateTask() {

    const [count, setCount] = useState(0);
    const [isDisabled, setIsDisbaled] = useState(false);

    function increment() {
        setIsDisbaled(false);

        setCount(count + 1);

        // if (count > -1) {
        //     setIsDisbaled(false)
        // }
    };

    function decrement() {
        setCount(count - 1);

        if (count === 1) {
            setIsDisbaled(true);
        };
    };

    return (
        <>
            <h1>State-Task</h1>

            <button onClick={increment}>Increment</button>

            <h1>{count}</h1>

            <button disabled={isDisabled} onClick={decrement}>Decrement</button>

        </>
    )
}

export default StateTask