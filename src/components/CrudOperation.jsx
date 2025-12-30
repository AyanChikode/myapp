import axios from 'axios';
import React, { useEffect, useState } from 'react'

function CrudOperation() {

     const [id, setId] = useState(undefined);

    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: ""
    });

    const [newData, setNewData] = useState([]);

    function handleChange(event) {
        setData({ ...data, [event.target.id]: event.target.value });
    };

    function handleSubmit(e) {
        e.preventDefault();


        if (id === undefined) {

            axios.post("https://694832d81ee66d04a44eef4e.mockapi.io/students", data)
                .then((result) => {
                    console.log(result.data);
                    loadData();
                }).catch((err) => {
                    console.log("Server Side Error !!!");
                });


            setData({
                firstName: "",
                lastName: "",
                email: "",
                mobile: ""
            });

        } else {

            axios.put("https://694832d81ee66d04a44eef4e.mockapi.io/students/" + id, data)
                .then((res) => {
                    console.log(res.data);

                    loadData();

                    setData({
                        firstName: "",
                        lastName: "",
                        email: "",
                        mobile: ""
                    });

                    setId(undefined);

                })
        }
    };

    function loadData() {

       
        axios.get("https://694832d81ee66d04a44eef4e.mockapi.io/students")
            .then((res) => {
                console.log(res.data);
                setNewData(res.data);
            });
    };

    useEffect(() => {
        loadData();
    }, []);

    function handleDelete(id) {

        axios.delete("https://694832d81ee66d04a44eef4e.mockapi.io/students/" + id)
            .then((res) => {
                console.log(res.data);
                loadData();
            });
    };
useEffect(() => {
    loadData();
}, [])
    function handleUpdate(id) {
        setId(id);

        axios.get("https://694832d81ee66d04a44eef4e.mockapi.io/students/" + id)
            .then((res) => {
                console.log(res.data);

                setData({
                    firstName: res.data.firstName,
                    lastName: res.data.lastName,
                    email: res.data.email,
                    mobile: res.data.mobile
                })

            });
    }



    return (
        <>
            <h1>Crud Operation</h1>

            <div className="container">
                <div className="row">

                    {/* Registration Form */}
                    <div className="col-lg-5">
                        <section class="bg-light py-3 py-md-5">
                            <div class="container">
                                <div class="row justify-content-center">
                                    <div class="">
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
                    </div>

                    {/* Data in Table */}
                    <div className="col-lg-7 mt-5">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th scope="col">#</th>
                                    <th scope="col">FirstName</th>
                                    <th scope="col">LastName</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Mobile</th>
                                    <th scope="col">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    newData.map((student, i) => {
                                        return (
                                            <tr>
                                                <th scope="row">{i + 1}</th>
                                                <td>{student.firstName}</td>
                                                <td>{student.lastName}</td>
                                                <td>{student.email}</td>
                                                <td>{student.mobile}</td>
                                                <td>
                                                    <button onClick={() => handleUpdate(student.id)} className='btn btn-primary m-1'><i class="fa-solid fa-pencil"></i></button>
                                                    <button onClick={() => handleDelete(student.id)} className='btn btn-danger'><i class="fa-solid fa-trash"></i></button>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
};

export default CrudOperation