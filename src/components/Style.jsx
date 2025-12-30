
function Style() {

    const head = {
        color: "red",
        backgroundColor: "black"
    };

    // ------------------------------------------------

    const style = {
        para1 : { color: "red", backgroundColor: "black" },
        para2 :  { color: "green", backgroundColor: "black" },
        para3 : { color: "blue", backgroundColor: "black" }
    };

    return (
        <>
           
            <h1 style={{ color: "green", backgroundColor: "black" }}>Style Componenet</h1>

            <hr /><hr />
            

            <h1 style={head}>Internal CSS</h1>
            <hr /><hr />

            <p style={style.para1}>Lorem ipsum dolor sit amet.</p>
            <p style={style.para2}>Lorem ipsum dolor sit amet.</p>
            <p style={style.para3}>Lorem ipsum dolor sit amet.</p>
        </>
    )
};

export default Style;