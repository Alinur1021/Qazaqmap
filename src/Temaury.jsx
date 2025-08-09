import React, { useState } from "react";

function Ternary() {
  const temperature = 30;
  const [isDark, setDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor:
          temperature > 40
            ? "red"
            : temperature > 20
            ? "orange"
            : "blue",
        backgroundImage:
          temperature > 40
            ? "url('https://sal3soptin.patentpop.com/assets/images/provider/photos/2744409.jpeg')"
            : temperature > 20
            ? "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9FMUd3biS2lYRZ1Fi5wybJCT3YUaFzPFQ&s')"
            : "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9FMUd3biS2lYRZ1Fi5wybJCT3YUaFzPFQ&s')",
      }}
    >
      {temperature > 40
        ? "Күн"
        : temperature > 20
        ? "Жылы"
        : "Суық"}

      <button onClick={() => setDark(!isDark)}>
        {isDark ? "dark mode" : "light mode"}
      </button>
    </div>
  );
}

export default Temaury;