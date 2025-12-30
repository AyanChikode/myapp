import carosual1 from '/assets/images/virat.jpg'
import carosual5 from '/assets/images/Rohit.jpg'
import carosual4 from '/assets/images/carosual4.jpg'



function Gallery() {
    return (
        <>
            <h1>Gallery Component</h1>
            <div className='card'>
                <div className='card-header'>
                    <img src={carosual4} alt="..."/>
                    <p>This man is formar Indian Captian M.S.Dhoni</p>
                    <img src={carosual5} alt="..."/>
                    <p>This is our hitman Rohit Sharma</p>
                </div>
                <div className='card-header'>
                    <img src={carosual1} alt="..."/>
                    <p>The King of Cricket Virat Kohli</p>
                </div>
            </div>
        </>
    )
};

export default Gallery;