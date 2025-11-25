import React, { useEffect, useState } from "react";
import Pixabaycontext from "./Pixabaycontext";

const Pixabaystate = (props) => {
  const [image_data, setimage_data] = useState([]);
  const [query, setquery] = useState("london");
  const api_key = "53329917-a5579deb1b32d7f8e4424c4c4";
  useEffect(() => {
    const fatchdata = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&pretty=true&per_page=100`
      );
      const data = await api.json();
      setimage_data(data.hits);
      console.log(data.hits);
    };

    fatchdata();
    // Any initialization logic can go here
  }, [query]);
  const fetchImagebycat = async (cat) => {
    const api = await fetch(
      `https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&pretty=true&per_page=50`
    );
    const data = await api.json();
    setimage_data(data.hits);
    console.log(data.hits);
  };
  return (
    <Pixabaycontext.Provider value={{ image_data, fetchImagebycat, setquery }}>
      {props.children}
    </Pixabaycontext.Provider>
  );
};

export default Pixabaystate;
