import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

const Booking = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [placeError, setPlaceError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    phoneno: "",
    email: "",
    date: "",
  });

  // 3. Validity status (true/false) for each field + button
  const [valid, setValid] = useState({
    name: false,
    phoneno: false,
    email: false,
    date: false,
    isButtonActive: false,
  });

  useEffect(() => {
    api
      .get(`/api/places/${id}`)
      .then((res) => setPlace(res.data))
      .catch(() => {
        setPlaceError("Could not load this place. Please try again later.");
      });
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
    validation(postname, postvalue);
  };

  // 5. validation updates copied objects and saves state at the end
  const validation = (fieldName, fieldValue) => {
    let newErrors = { ...errors };
    let newValid = { ...valid };

    switch (fieldName) {
      case "name":
        if (fieldValue.trim() === "") {
          newErrors.name = "Name should not be blank";
          newValid.name = false;
        } else if (fieldValue.length < 3) {
          newErrors.name = "Name must be at least 3 characters";
          newValid.name = false;
        } else {
          newErrors.name = "";
          newValid.name = true;
        }
        break;

      case "phoneno":
        if (fieldValue.trim() === "") {
          newErrors.phoneno = "phone number should not be blank";
          newValid.phoneno = false;
        } else if (!/^\d{10}$/.test(fieldValue)) {
          newErrors.phoneno = "Enter a valid 10-digit phone number";
          newValid.phoneno = false;
        } else {
          newErrors.phoneno = "";
          newValid.phoneno = true;
        }
        break;

      case "email":
        const regex = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
        if (fieldValue.trim() === "") {
          newErrors.email = "Email should not be blank";
          newValid.email = false;
        } else if (!regex.test(fieldValue)) {
          newErrors.email = "Email must be in valid format";
          newValid.email = false;
        } else {
          newErrors.email = "";
          newValid.email = true;
        }
        break;

      case "date": {
        const selectedDate = new Date(fieldValue);
        const today = new Date();
        selectedDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (fieldValue === "") {
          newErrors.date = "Please select a date";
          newValid.date = false;
        } else if (selectedDate <= today) {
          newErrors.date = "Date must be greater than current date";
          newValid.date = false;
        } else {
          newErrors.date = "";
          newValid.date = true;
        }
        break;
      }

      default:
        break;
    }

    // Enable button only when ALL fields are true
    newValid.isButtonActive =
      newValid.name && newValid.phoneno && newValid.email && newValid.date;

    setErrors(newErrors);
    setValid(newValid);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    try {
      await api.post("/api/register", { ...list, placeId: id });
      alert("your booking is completed");
      navigate("/");
    } catch (err) {
      setSubmitError(
        err.response?.data?.error ||
          "Could not complete the booking. Please try again.",
      );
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
      {placeError && (
        <div className="alert alert-danger" role="alert">
          {placeError}
        </div>
      )}

      <div className="row justify-content-center">
        <div className="col-md-6 mb-4">
          <form
            className="border border-primary border-2 rounded-3 p-4 shadow bg-white"
            onSubmit={handleSubmit}
          >
            {submitError && (
              <div className="alert alert-danger" role="alert">
                {submitError}
              </div>
            )}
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
              <span
                className="text-danger d-block"
                style={{ minHeight: "24px" }}
              >
                {errors.name}
              </span>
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
              <span
                className="text-danger d-block"
                style={{ minHeight: "24px" }}
              >
                {errors.phoneno}
              </span>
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
              <span
                className="text-danger d-block"
                style={{ minHeight: "24px" }}
              >
                {errors.email}
              </span>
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
              <span
                className="text-danger d-block"
                style={{ minHeight: "24px" }}
              >
                {errors.date}
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!valid.isButtonActive || !place}
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default Booking;
