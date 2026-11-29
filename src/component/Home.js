import { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const [list, setlist] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/api/places")
      .then((item) => {
        setlist(item.data);
      })
      .catch(() => {
        setError("Could not load destinations. Please try again later.");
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
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <div className="row">{displayCards()}</div>
        </div>
      </div>
    </>
  );
};
export default Home;
