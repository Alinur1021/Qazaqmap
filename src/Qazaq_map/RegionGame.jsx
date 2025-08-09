import React, { useState } from "react";

const аймақтар = [
  { name: "Ақмола", code: "KZ-01" },
  { name: "Ақтөбе", code: "KZ-02" },
  { name: "Алматы", code: "KZ-05" },
  { name: "Атырау", code: "KZ-06" },
  { name: "Батыс Қазақстан", code: "KZ-07" },
  { name: "Жамбыл", code: "KZ-08" },
  { name: "Қарағанды", code: "KZ-09" },
  { name: "Қостанай", code: "KZ-10" },
  { name: "Қызылорда", code: "KZ-11" },
  { name: "Маңғыстау", code: "KZ-12" },
  { name: "Павлодар", code: "KZ-14" },
  { name: "Солтүстік Қазақстан", code: "KZ-15" },
  { name: "Шығыс Қазақстан", code: "KZ-16" },
  { name: "Жетісу (Талдықорған)", code: "KZ-17" },
  { name: "Нұр-Сұлтан", code: "KZ-63" },
  { name: "Алматы қаласы", code: "KZ-ALA" },
  { name: "Шымкент қаласы", code: "KZ-SHV" },
];

function RegionGame() {
  const [currentRegion, setCurrentRegion] = useState(null);
  const [error, setError] = useState(false);

  const chooseRandomRegion = () => {
    const random = аймақтар[Math.floor(Math.random() * аймақтар.length)];
    setCurrentRegion(random);
    setError(false);
  };

  const checkAnswer = (code) => {
    if (code === currentRegion.code) {
      alert("Дұрыс! 🎉");
      setError(false);
      setCurrentRegion(null);
    } else {
      setError(true);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20, textAlign: "center", fontFamily: "Arial" }}>
      <h2>Қазақстан аймақтарының нөмірлері ойыны</h2>
      <button onClick={chooseRandomRegion} style={{ padding: "10px 20px", marginBottom: 20, cursor: "pointer" }}>
        Аймақ таңдау
      </button>

      {currentRegion && (
        <div>
          <p><b>Аймақ атауы:</b> {currentRegion.name}</p>
          <p>Төмендегі нөмірлерден дұрыс кодты таңдаңыз:</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {аймақтар
              .sort(() => Math.random() - 0.5)
              .slice(0, 4)
              .concat(currentRegion)
              .sort(() => Math.random() - 0.5)
              .map(({ code }, i) => (
                <button
                  key={i}
                  onClick={() => checkAnswer(code)}
                  style={{
                    padding: 10,
                    minWidth: 70,
                    cursor: "pointer",
                    backgroundColor: error && code !== currentRegion.code ? "#f8d7da" : "#e2e3e5",
                    border: "1px solid #ccc",
                    borderRadius: 5,
                    fontWeight: "bold",
                  }}
                >
                  {code}
                </button>
              ))}
          </div>
          {error && <p style={{ color: "red", marginTop: 15 }}>Қате! Қайта көріңіз.</p>}
        </div>
      )}
    </div>
  );
}

export default RegionGame;
