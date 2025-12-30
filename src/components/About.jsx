import React from 'react'

function About() {
    return (
        <>
            <h1>About Componenet</h1>
            <label htmlFor="">Name</label> <br />
            <input type="text" placeholder='Enter your Name' />
            <div>
            <label htmlFor="">address</label> <br />
            <input type="text" placeholder='Enter your address' />
            </div>
        </>
    )
}

export default About;