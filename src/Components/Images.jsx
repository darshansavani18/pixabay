import React, { useContext } from "react";
import Pixabaycontext from "../Context/Pixabaycontext.jsx";

const Images = () => {
  const { image_data } = useContext(Pixabaycontext);
  return (
    <div className="container my-5">
      <div className="flex">
        {image_data.map((iamge) => (
          <div key={iamge.id}>
            <div className="item">
              <img src={iamge.largeImageURL} alt="alter" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Images;
