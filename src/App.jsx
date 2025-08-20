import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  let [data, setData] = useState([]);
  let [count, setcount] = useState(1);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/trending/movie/day?api_key=a2d86755e5d6eac04182233d4c6dcb1e&page=${count}`
    )
      .then((req) => req.json())
      .then((res) => {
        setData([...data, ...res.results]);
        console.log(res);
      });
  }, [count]);

  let handelMore = () => {
    setcount(count + 1);
  };

  return (
    <>
      <div className="background">
        {data.map((e, i) => (
          <div key={i} className="box">
            <img
              src={`https://image.tmdb.org/t/p/w500${e.poster_path}`}
              alt={e.original_title}
            />
            <h2>Name : {e.original_title}</h2>
            <h3>Release : {e.release_date}</h3>
            <p>Overview : {e.overview}</p>
          </div>
        ))}
      </div>
          <a href="#two">bottom</a>

        <h1 className="top">Lights Camera Stream !</h1>

      <button id="two" className="one" onClick={handelMore}>More Movies</button>
    </>
  );
};

export default App;
