import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Booking = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [place, setPlace] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/places/${id}`)
      .then((res) => setPlace(res.data))
      .catch((err) => console.log(err));
  }, [id]);
  const [list, setlist] = useState({
    name: "",
    phoneno: "",
    email: "",
    date: "",
  });

  const handleChange = (e) => {
    const postname = e.target.name;
    const postvalue = e.target.value;
    setlist({ ...list, [postname]: postvalue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/register", list);
      console.log(list);
      alert("your booking is completed");
    } catch (err) {
      console.log(err);
    } finally {
      navigate("/");
    }
  };
  return (
    <div
      className="container-fluid min-vh-100 py-5"
      style={{
        backgroundImage: place ? `url(${place.image})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1 className="text-white text-center mb-4">
        Let's visit {place ? place.placeName : "Loading..."}!
      </h1>

      <div className="row justify-content-center">
        <div className="col-md-6 mb-4">
          <form
            className="border border-primary border-2 rounded-3 p-4 shadow bg-white"
            onSubmit={handleSubmit}
          >
            {/* Name input */}
            <div className="mb-3">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id="name"
                className="form-control"
                placeholder="Enter name"
                onChange={handleChange}
                value={list.name}
              />
            </div>

            {/* Phone input */}
            <div className="mb-3">
              <label htmlFor="phoneno">Phone no:</label>
              <input
                type="tel"
                name="phoneno"
                id="phoneno"
                className="form-control"
                placeholder="Enter phone no"
                onChange={handleChange}
                value={list.phoneno}
              />
            </div>

            {/* Email input */}
            <div className="mb-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                className="form-control"
                placeholder="Enter email"
                onChange={handleChange}
                value={list.email}
              />
            </div>

            {/* Date input */}
            <div className="mb-3">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                name="date"
                id="date"
                className="form-control"
                onChange={handleChange}
                value={list.date}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Booking;
