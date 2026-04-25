import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "250px", height: "100vh" }}>
      <h5>Qur'an Web</h5>

      <ul className="nav flex-column mt-4">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/">Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/surah">Daftar Surah</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/about">About</Link>
        </li>
      </ul>
    </div>
  )
}

export default Navbar