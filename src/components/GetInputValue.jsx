import React, { useState } from 'react'

function GetInputValue() {

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");


    function handleSubmit() {
        console.log("Name : ", name);
        console.log("Surname : ", surname);
        console.log("Email : ", email);
        console.log("Mobile : ", mobile);


        setName("");
        setSurname("");
        setEmail("");
        setMobile("");
    };

    return (
        <>
            <h1>GetInputValue</h1>

            <div className="container mt-5">
                <div className="row">
                    <div className="col-lg-4"></div>
                    <div className="col-lg-4">
                        <form>
                            {/* <!-- FirstName --> */}
                            <div data-mdb-input-init class="form-outline mb-4">
                                <label class="form-label" for="form2Example1">FirstName</label>
                                <input value={name} onChange={(e)=>setName(e.target.value)} type="text" id="firstName" class="form-control" />
                            </div>

                            {/* <!-- LastName --> */}
                            <div data-mdb-input-init class="form-outline mb-4">
                                <label class="form-label" for="form2Example2">LastName</label>
                                <input value={surname} onChange={(e)=>setSurname(e.target.value)} type="text" id="lastName" class="form-control" />
                            </div>

                            {/* <!-- Email --> */}
                            <div data-mdb-input-init class="form-outline mb-4">
                                <label class="form-label" for="form2Example2">Email</label>
                                <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" id="lastName" class="form-control" />
                            </div>

                            {/* <!-- Mobile --> */}
                            <div data-mdb-input-init class="form-outline mb-4">
                                <label class="form-label" for="form2Example2">Mobile</label>
                                <input value={mobile} onChange={(e)=>setMobile(e.target.value)} type="text" id="lastName" class="form-control" />
                            </div>

                            {/* <!-- Submit button --> */}
                            <button onClick={handleSubmit} type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-primary btn-block mb-4">Submit</button>

                            {/* <!-- Register buttons --> */}
                            <div class="text-center">
                                <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                    <i class="fab fa-facebook-f"></i>
                                </button>

                                <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                    <i class="fab fa-google"></i>
                                </button>

                                <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                    <i class="fab fa-twitter"></i>
                                </button>

                                <button type="button" data-mdb-button-init data-mdb-ripple-init class="btn btn-link btn-floating mx-1">
                                    <i class="fab fa-github"></i>
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="col-lg-4"></div>
                </div>
            </div>
        </>
    )
}

export default GetInputValue