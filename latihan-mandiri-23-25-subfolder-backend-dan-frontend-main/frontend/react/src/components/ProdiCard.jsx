function ProdiCard({ prodi, isLoggedIn, onEdit, onHapus }) {
  return (
    <div className="card">
      <h3>{prodi.nama}</h3>
      <p>Jenjang: {prodi.jenjang}</p>

      {isLoggedIn && (
        <div
          className="card-actions"
          style={{ marginTop: "10px", display: "flex", gap: "8px" }}
        >
          <button type="button" onClick={() => onEdit(prodi)}>
            Edit
          </button>
          <button
            type="button"
            onClick={() => onHapus(prodi._id)}
            style={{ backgroundColor: "#dc2626", color: "white" }}
          >
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default ProdiCard;