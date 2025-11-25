import React from "react";
import Pixabaycontext from "../Context/Pixabaycontext.jsx";

const Navbar = () => {
  const { fetchImagebycat, setquery } = React.useContext(Pixabaycontext);
  return (
    <>
      <div className="container text-center my-3">
        <button
          onClick={() => fetchImagebycat("nature")}
          type="button"
          className="btn btn-outline-primary mx-3"
        >
          Nature
        </button>
        <button
          onClick={() => fetchImagebycat("science")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Science
        </button>
        <button
          onClick={() => fetchImagebycat("sports")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          Sports
        </button>
        <button
          onClick={() => fetchImagebycat("computer")}
          type="button"
          className="btn btn-outline-danger mx-3"
        >
          Computer
        </button>
        <button
          onClick={() => fetchImagebycat("buildings")}
          type="button"
          className="btn btn-outline-warning mx-3"
        >
          Buildings
        </button>
        <button
          onClick={() => fetchImagebycat("travel")}
          type="button"
          className="btn btn-outline-info mx-3"
        >
          Travel
        </button>
        <button
          onClick={() => fetchImagebycat("food")}
          type="button"
          className="btn btn-outline-light mx-3"
        >
          Food
        </button>
        <button
          onClick={() => fetchImagebycat("transportation")}
          type="button"
          className="btn btn-outline-primary mx-3"
        >
          Transportasion
        </button>
      </div>
      <div className="container" style={{ width: "700px" }}>
        <input
          type="text"
          onChange={(e) => setquery(e.target.value)}
          className="form-control bg-dark text-light"
        ></input>
      </div>
    </>
  );
};

export default Navbar;
