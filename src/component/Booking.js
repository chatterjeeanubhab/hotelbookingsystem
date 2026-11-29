import { useEffect, useState } from "react";
import axios from "axios";

const Booking = () => {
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
    }
  };
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 mb-4">
          <form className="form-group" onSubmit={handleSubmit}>
            {/* name input */}
            <div className="mb-3">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                name="name"
                id={list.name}
                className="form-control"
                placeholder="enter name"
                onChange={handleChange}
              />
            </div>

            {/* phoneno input */}

            <div className="mb-3">
              <label htmlFor="phoneno">phone no:</label>
              <input
                type="tel"
                name="phoneno"
                id={list.phoneno}
                className="form-control"
                placeholder="enter phone no"
                onChange={handleChange}
              />
            </div>

            {/* email input */}
            <div className="mb-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                id={list.email}
                className="form-control"
                placeholder="enter email"
                onChange={handleChange}
              />
            </div>

            {/* booking date input */}
            <div className="mb-3">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                name="date"
                id={list.date}
                className="form-control"
                placeholder="enter date"
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Booking;
