// Mini Project - Pertemuan 23-24-25: Komponen anak dengan tombol Edit & Hapus

function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="card">
      <h3>{mahasiswa.nama}</h3>
      <p>NIM: {mahasiswa.nim}</p>

      {isLoggedIn && (
        <div
          className="card-actions"
          style={{ marginTop: "10px", display: "flex", gap: "8px" }}
        >
          <button type="button" onClick={() => onEdit(mahasiswa)}>
            Edit
          </button>
          <button
            type="button"
            onClick={() => onHapus(mahasiswa._id)}
            style={{ backgroundColor: "#dc2626", color: "white" }}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;