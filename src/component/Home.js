import { useState, useEffect } from "react";
import axios from "axios";
const Home = () => {
  const [list, setlist] = useState([]);
  const [error, setError] = useState();

  useEffect(() => {
    axios
      .get("http://localhost:5000/places")
      .then((item) => {
        setlist(item.data);
        console.log(item.data);
      })
      .catch((err) => {
        setError(err);
        console.log(error);
      });
  }, []);

  const displaycards = () => {
    return list.map((item) => <h1 key={item.id}>{item.placeName}</h1>);
  };
  return (
    <>
      <div>{displaycards()}</div>
    </>
  );
};
export default Home;
