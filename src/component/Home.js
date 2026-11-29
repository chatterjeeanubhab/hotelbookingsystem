import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const [list, setlist] = useState([]);
  const [error, setError] = useState();
  const navigate = useNavigate();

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

  const displayCards = () => {
    return list.map((item) => {
      return (
        <div className="col-md-4 mb-4" key={item.id}>
          <div className="card h-100 shadow-sm">
            <img
              src={item.image}
              className="card-img-top"
              alt={item.placeName}
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body mb-3">
              <h1 className="card-title text-success">{item.placeName}</h1>
              <h5 className="card-title">{item.description}</h5>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/Book/${item.id}`)}
              >
                Book
              </button>
            </div>
          </div>
        </div>
      );
    });
  };
  return (
    <>
      <div>
        <h1 className="text-secondary">
          Welcome to bonstay booking service!!!
        </h1>
        <h3 className="text-info">Lets explore:</h3>
        <div className="container mt-4">
          <div className="row">{displayCards()}</div>
        </div>
      </div>
    </>
  );
};
export default Home;
