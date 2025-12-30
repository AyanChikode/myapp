import React, { useState } from "react";

function State() {
  //    let [ayan, Chikode] = useState(0);

  //    return (
  //      <>
  //        <h2>Count: {ayan}</h2>

  //        <button onClick={() => Chikode(ayan + 1)}>+</button><br /><br />
  //       <button onClick={() => Chikode(ayan - 1)}>-</button>
  //      </>
  //    );

    const [ayan, chikode] = useState(0);

     function add() {
      chikode(ayan + 1);
    }

    function sub() {
      if (ayan > 0) {
        chikode(ayan - 1);
      }
    }

    return (
      <div>
        <h2>Count: {ayan}</h2>

        <button onClick={add}>+</button><br /><br />

        <button onClick={sub} disabled={ayan === 0}>
          -
        </button>
      </div>
    );

   
  

}

export default State