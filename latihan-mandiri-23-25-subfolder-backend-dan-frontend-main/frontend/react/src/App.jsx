// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Lengkap dengan CRUD Mahasiswa & CRUD Program Studi (/prodi)

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import api from "./api/axiosInstance";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import ProdiForm from "./components/ProdiForm";
import ProdiList from "./components/ProdiList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function extractArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function DaftarMahasiswaPage({ isLoggedIn, onLoginBerhasil, onLogout }) {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    api
      .get("/mahasiswa")
      .then((res) => setMahasiswa(extractArray(res.data)))
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post("/mahasiswa", mahasiswaBaru);
      const created = res.data?.data ?? res.data;
      setMahasiswa((prev) => [...(Array.isArray(prev) ? prev : []), created]);
    } catch {
      alert("Gagal menambah data (pastikan Anda sudah login)");
    }
  }

  async function handleUpdate(id, dataUpdate) {
    try {
      const res = await api.put(`/mahasiswa/${id}`, dataUpdate);
      const updated = res.data?.data ?? res.data;
      setMahasiswa((prev) =>
        (Array.isArray(prev) ? prev : []).map((m) => (m._id === id ? updated : m))
      );
      setEditingMahasiswa(null);
    } catch {
      alert("Gagal memperbarui data mahasiswa");
    }
  }

  async function handleHapus(id) {
    if (!window.confirm("Yakin ingin menghapus data mahasiswa ini?")) return;
    try {
      await api.delete(`/mahasiswa/${id}`);
      setMahasiswa((prev) =>
        (Array.isArray(prev) ? prev : []).filter((m) => m._id !== id)
      );
      if (editingMahasiswa?._id === id) setEditingMahasiswa(null);
    } catch {
      alert("Gagal menghapus data mahasiswa");
    }
  }

  const mahasiswaTersaring = (Array.isArray(mahasiswa) ? mahasiswa : []).filter((m) =>
    m.nama?.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <MahasiswaForm
            onTambah={handleTambah}
            editingData={editingMahasiswa}
            onUpdate={handleUpdate}
            onBatalEdit={() => setEditingMahasiswa(null)}
          />
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={onLoginBerhasil} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(mhs) => setEditingMahasiswa(mhs)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function DaftarProdiPage({ isLoggedIn, onLoginBerhasil, onLogout }) {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    api
      .get("/prodi")
      .then((res) => setProdi(extractArray(res.data)))
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  async function handleTambah(prodiBaru) {
    try {
      const res = await api.post("/prodi", prodiBaru);
      const created = res.data?.data ?? res.data;
      setProdi((prev) => [...(Array.isArray(prev) ? prev : []), created]);
    } catch {
      alert("Gagal menambah program studi (pastikan Anda sudah login)");
    }
  }

  async function handleUpdate(id, dataUpdate) {
    try {
      const res = await api.put(`/prodi/${id}`, dataUpdate);
      const updated = res.data?.data ?? res.data;
      setProdi((prev) =>
        (Array.isArray(prev) ? prev : []).map((p) => (p._id === id ? updated : p))
      );
      setEditingProdi(null);
    } catch {
      alert("Gagal memperbarui program studi");
    }
  }

  async function handleHapus(id) {
    if (!window.confirm("Yakin ingin menghapus program studi ini?")) return;
    try {
      await api.delete(`/prodi/${id}`);
      setProdi((prev) =>
        (Array.isArray(prev) ? prev : []).filter((p) => p._id !== id)
      );
      if (editingProdi?._id === id) setEditingProdi(null);
    } catch {
      alert("Gagal menghapus program studi");
    }
  }

  const prodiTersaring = (Array.isArray(prodi) ? prodi : []).filter((p) =>
    p.nama?.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onTambah={handleTambah}
            editingData={editingProdi}
            onUpdate={handleUpdate}
            onBatalEdit={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={onLoginBerhasil} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <ProdiList
          prodi={prodiTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(item) => setEditingProdi(item)}
          onHapus={handleHapus}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  return (
    <div className="app">
      <PageHeader judul="Sistem Informasi Akademik" />
      <Routes>
        <Route
          path="/"
          element={
            <DaftarMahasiswaPage
              isLoggedIn={isLoggedIn}
              onLoginBerhasil={() => setIsLoggedIn(true)}
              onLogout={handleLogout}
            />
          }
        />
        <Route
          path="/prodi"
          element={
            <DaftarProdiPage
              isLoggedIn={isLoggedIn}
              onLoginBerhasil={() => setIsLoggedIn(true)}
              onLogout={handleLogout}
            />
          }
        />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;