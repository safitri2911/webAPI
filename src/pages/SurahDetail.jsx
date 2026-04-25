import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const SurahDetail = () => {
  const { number } = useParams()
  const [data, setData] = useState([])

  useEffect(() => {
    fetch(
      `https://api.alquran.cloud/v1/surah/${number}/editions/quran-uthmani,en.asad,ar.alafasy`
    )
      .then(res => res.json())
      .then(res => setData(res.data))
  }, [number])

  const arab = data[0]?.ayahs
  const arti = data[1]?.ayahs
  const audio = data[2]?.ayahs

  return (
    <div>
      <h2>Surah {number}</h2>

      {!arab && <p>Loading...</p>}

      {arab &&
        arab.map((a, index) => (
          <div key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "10px"
            }}
          >
            {/* ARAB */}
            <p style={{ fontSize: "22px", textAlign: "right" }}>
              {a.text}
            </p>

            {/* ARTI */}
            <p style={{ color: "gray" }}>
              {arti[index].text}
            </p>

            {/* AUDIO FIX */}
            <audio controls style={{ width: "100%" }}>
              <source src={audio[index].audio} type="audio/mpeg" />
            </audio>
          </div>
        ))}
    </div>
  )
}

export default SurahDetail