import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const SurahList = () => {
  const [surah, setSurah] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah")
      .then(res => res.json())
      .then(res => setSurah(res.data))
  }, [])

  const filtered = surah.filter(s =>
    s.englishName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Daftar Surah</h2>

      <input
        type="text"
        placeholder="Cari surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px"
        }}
      />

      {filtered.map(s => (
        <div key={s.number}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >
          <Link to={`/surah/${s.number}`}>
            {s.number}. {s.englishName}
          </Link>
        </div>
      ))}
    </div>
  )
}

export default SurahList