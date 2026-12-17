
import ProdiCard from "./ProdiCard";

function ProdiList({ prodi, isLoggedIn, onEdit, onHapus }) {
  if (prodi.length === 0) {
    return <p className="empty">Tidak ada program studi yang ditemukan.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {prodi.map((p) => (
        <ProdiCard
          key={p._id}
          prodi={p}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onHapus={onHapus}
        />
      ))}
    </div>
  );
}

export default ProdiList;