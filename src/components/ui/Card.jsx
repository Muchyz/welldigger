export default function Card({ children }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      {children}
    </div>
  );
}
