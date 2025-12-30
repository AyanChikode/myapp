import { Link } from "react-router-dom";

function Header() {

    return (
        <>
            <nav class="navbar navbar-expand-lg navbar-light bg-light">
                <div class="container-fluid">
                    <Link to={"/"}>
                        <a class="navbar-brand" href="#">
                            <img style={{ width: "100px" }} src="https://igaptechnologies.com/assets/images/logo.png" alt="" />
                        </a>
                    </Link>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <Link to={"/about"} class="nav-item text-decoration-none">
                                <a class="nav-link">About</a>
                            </Link>
                            <Link to="/gallery" class="nav-item text-decoration-none">
                                <a class="nav-link">Gallery</a>
                            </Link>
                            <Link to={"/style"} class="nav-item text-decoration-none">
                                <a class="nav-link">Style</a>
                            </Link>
                            <Link to={"/contact"} class="nav-item text-decoration-none">
                                <a class="nav-link">Contact</a>
                            </Link>
                            <Link to={"/state"} class="nav-item text-decoration-none">
                                <a class="nav-link">State</a>
                            </Link>
                            <Link to={"/statetask"} class="nav-item text-decoration-none">
                                <a class="nav-link">StateTask</a>
                            </Link>
                            <Link to={"/getValue"} class="nav-item text-decoration-none">
                                <a class="nav-link">Get Input Value</a>
                            </Link>
                             <Link to={"/getValue1"} class="nav-item text-decoration-none">
                                <a class="nav-link">Get Input Value1</a>
                            </Link>
                            <Link to={"/crud-Operator"} class="nav-item text-decoration-none">
                                <a class="nav-link">Crud_Operator</a>
                            </Link>
                            <Link to={"/crud-Operator-retry"} class="nav-item text-decoration-none">
                                <a class="nav-link">Crud_Operator_Retry</a>
                            </Link>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
};

export default Header;