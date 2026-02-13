import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CountPage.css";

const ADMIN_PASSWORD = "rakesh1128"; // 🔒 Change if needed

const emptyForm = {
  name: "",
  release: "",
  poster: "",
  cast: "",
  crew: "",
};

const AdminPage = () => {

  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");

  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem("adminLoggedIn") === "true") {
      setIsLoggedIn(true);
      loadMovies();
    }
  }, []);

  /* 🔐 LOGIN */
  const login = () => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("adminLoggedIn", "true");
      setIsLoggedIn(true);
      loadMovies();
    } else {
      alert("Wrong password!");
    }
  };

  /* 🚪 LOGOUT */
  const logout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
    setPassword("");
  };

  /* ⬅ BACK TO USER PAGE */
  const goBack = () => {
    navigate("/");
  };

  /* 📥 LOAD MOVIES */
  const loadMovies = () => {
    const stored = JSON.parse(localStorage.getItem("movies")) || [];
    setMovies(stored);
  };

  /* 💾 SAVE MOVIES */
  const saveMovies = (data) => {
    localStorage.setItem("movies", JSON.stringify(data));
    setMovies(data);
  };

  /* ✏ FORM CHANGE */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  /* ✅ VALIDATE */
  const validate = () => {
    if (!form.name || !form.release || !form.poster) {
      alert("Movie Name, Release Date and Poster are required");
      return false;
    }
    return true;
  };

  /* ➕ ADD / UPDATE */
  const addOrUpdateMovie = () => {
    if (!validate()) return;

    if (editIndex !== null) {
      const updated = movies.map((m, i) =>
        i === editIndex ? form : m
      );
      saveMovies(updated);
      setEditIndex(null);
    } else {
      saveMovies([...movies, form]);
    }

    setForm(emptyForm);
  };

  /* ✏ EDIT */
  const editMovie = (index) => {
    setForm(movies[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* 🗑 DELETE */
  const deleteMovie = (index) => {
    if (!window.confirm("Delete this movie?")) return;
    saveMovies(movies.filter((_, i) => i !== index));
  };

  /* 🔑 LOGIN SCREEN */
  if (!isLoggedIn) {
    return (
      <div className="site-container">

        <button className="admin-btn" onClick={goBack}>⬅ Back</button>

        <h1>🔐 Admin Login</h1>

        <div className="admin-form">
          <input
            type="password"
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={login}>Login</button>
        </div>

      </div>
    );
  }

  /* 🎬 ADMIN PANEL */
  return (
    <div className="site-container">

      <div className="top-bar">

        <button className="admin-btn" onClick={goBack}>⬅ Back</button>

        <h1>🎬 Admin Movie Manager</h1>

        <button className="admin-btn" onClick={logout}>Logout</button>

      </div>

      <div className="admin-form">

        <input
          name="name"
          placeholder="Movie Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="datetime-local"
          name="release"
          value={form.release}
          onChange={handleChange}
        />

        <input
          name="poster"
          placeholder="Poster Image URL"
          value={form.poster}
          onChange={handleChange}
        />

        <input
          name="cast"
          placeholder="Cast"
          value={form.cast}
          onChange={handleChange}
        />

        <input
          name="crew"
          placeholder="Crew"
          value={form.crew}
          onChange={handleChange}
        />

        <button onClick={addOrUpdateMovie}>
          {editIndex !== null ? "Update Movie" : "Add Movie"}
        </button>

      </div>

      <h2>📋 Movies List</h2>

      {movies.length === 0 && <p>No movies added yet</p>}

      {movies.map((movie, index) => (
        <div key={index} className="admin-list">

          <span>{movie.name}</span>

          <div>
            <button onClick={() => editMovie(index)}>Edit</button>
            <button onClick={() => deleteMovie(index)}>Delete</button>
          </div>

        </div>
      ))}

    </div>
  );
};

export default AdminPage;
