import { useEffect, useState } from "react"

const Surah = () => {
  const [surahList, setSurahList] = useState([])
  const [selectedSurah, setSelectedSurah] = useState(null)
  const [ayat, setAyat] = useState([])
  const [search, setSearch] = useState("")

  // ambil daftar surah
  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah")
      .then(res => res.json())
      .then(data => setSurahList(data.data))
  }, [])

  // ambil ayat saat klik surah
  const getAyat = (number) => {
    fetch(`https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.asad`)
      .then(res => res.json())
      .then(data => {
        setSelectedSurah(number)
        setAyat(data.data)
      })
  }

  // filter search
  const filteredSurah = surahList.filter((s) =>
    s.englishName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container-fluid">
      <h2>Daftar Surah</h2>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        className="form-control my-3"
        placeholder="Cari surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {/* 📜 LIST SURAH */}
        <div className="col-md-4">
          <ul className="list-group">
            {filteredSurah.map((s) => (
              <li
                key={s.number}
                className="list-group-item list-group-item-action"
                onClick={() => getAyat(s.number)}
                style={{ cursor: "pointer" }}
              >
                {s.number}. {s.englishName}
              </li>
            ))}
          </ul>
        </div>

        {/* 📖 AYAT */}
        <div className="col-md-8">
          {selectedSurah && (
            <div>
              <h4>Surah {selectedSurah}</h4>

              {ayat.length > 0 &&
                ayat[0].ayahs.map((a, index) => (
                  <div key={index} className="mb-3 p-2 border rounded">
                    <p style={{ fontSize: "20px", textAlign: "right" }}>
                      {a.text}
                    </p>
                    <p className="text-muted">{ayat[1].ayahs[index].text}</p>

                    {/* 🔊 AUDIO */}
                    <audio controls>
                      <source
                        src={`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a.number}.mp3`}
                        type="audio/mpeg"
                      />
                    </audio>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Surah