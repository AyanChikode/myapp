import React, { useState } from 'react'

function GetInputValue1() {

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: ""
    });

    function handleChange(event) {
        setData({ ...data, [event.target.id]: event.target.value });
    };

    function handleSubmit(e) {
        e.preventDefault();
        console.log(data);

        setData({
            firstName: "",
            lastName: "",
            email: "",
            mobile: ""
        });
    };

    return (
        <>
            <h1>GetInvut Value - 2</h1>

            <section class="bg-light py-3 py-md-5">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
                            <div class="card border border-light-subtle rounded-3 shadow-sm">
                                <div class="card-body p-3 p-md-4 p-xl-5">
                                    <div class="text-center mb-3">
                                        <a href="#!">
                                            <img src="https://igaptechnologies.com/assets/images/logo.png" alt="BootstrapBrain Logo" width="175" height="57" />
                                        </a>
                                    </div>
                                    <h2 class="fs-6 fw-normal text-center text-secondary mb-4">Sign in to your account</h2>
                                    <form>
                                        <div class="row gy-2 overflow-hidden">
                                            <div class="col-12">
                                                <div class="form-floating mb-3">
                                                    <input value={data.firstName} onChange={handleChange} type="text" class="form-control" name="firstName" id="firstName" placeholder="vky39@gmail.com" required />
                                                    <label for="email" class="form-label">FirstName</label>
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-floating mb-3">
                                                    <input value={data.lastName} onChange={handleChange} type="text" class="form-control" id="lastName" placeholder="LastName" required />
                                                    <label for="LastName" class="form-label">LastName</label>
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-floating mb-3">
                                                    <input value={data.email} onChange={handleChange} type="text" class="form-control" id="email" placeholder="email" required />
                                                    <label for="email" class="form-label">Email</label>
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <div class="form-floating mb-3">
                                                    <input value={data.mobile} onChange={handleChange} type="text" class="form-control" id="mobile" placeholder="mobile" required />
                                                    <label for="mobile" class="form-label">Mobile</label>
                                                </div>
                                            </div>

                                            <div class="col-12">
                                                <div class="d-grid my-3">
                                                    <button onClick={handleSubmit} class="btn btn-primary btn-lg" type="submit">Submit</button>
                                                </div>
                                            </div>
                                            <div class="col-12">
                                                <p class="m-0 text-secondary text-center">Don't have an account? <a href="#!" class="link-primary text-decoration-none">Sign up</a></p>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
};

export default GetInputValue1