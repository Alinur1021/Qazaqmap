import React, { useState } from "react";
import Qazaqmap from "./Qazaqmap";
import Modal from "./Modal";
import "./index.css";

const places = [
  {
    name: "Лесное көлі (Көлсай-3)",
    region: "Жетісу облысы",
    description: "Тыныш, биік таулы орман ішінде орналасқан көл. Туристер аз келеді.",
    image:
      "https://tengrinews.kz/userdata/u187/2020-09/resize/d2fa1c1d6da8a037ad209a3605dbecad.jpeg",
    coordinates: { lat: 42.939, lng: 78.315 },
  },
  {
    name: "Торайғыр көлі",
    region: "Баянауыл, Павлодар обл.",
    description:
      "Торайғыр ауылы маңындағы тау көлі, ерекше тыныштық мекені.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/8/88/Bayanaul_National_Reserve_Park_Toraigyr_Lake.jpg",
    coordinates: { lat: 50.696, lng: 75.872 },
  },
  {
    name: "Марқа көл",
    region: "ШҚО, Марқакөл ұлттық паркі",
    description:
      "Қазақстанның шығысындағы ең таза әрі ерекше көлдердің бірі.",
    image:
      "https://kz24.news/wp-content/uploads/2025/01/markakolskiy-zapovednik.jpg",
    coordinates: { lat: 48.616, lng: 86.546 },
  },
  {
    name: "Арасан өзені",
    region: "Жетісу Алатауы",
    description: "Қазақстанның ең таза әрі ерекше өзендердін бірі.",
    image: "https://visiteast.kz/assets/files/reki/arasan%20(3).jpg",
    coordinates: { lat: 47.250, lng: 81.650 },
  },
  {
    name: "Сусінген өзені",
    region: "Түркістан облысы, Қаратау жотасы",
    description: "Қазақстаның тамаша табиғатынын қасында орналасқан өзен.",
    image:
      "https://yastatic.net/naydex/yandex-search/Iqbj8D069/0cff6elF/TX2pSBjielbP9CkkejN0PKw61m_baqXRdj0BLSwNF8jbATjpfMuPTVJO50Ds53tMGmBsLnNMNbcA2qIl74rN1C1MrHlsJg43CiFtVd9z9Az8GwO76ntgcTPspQjp2YdIfvFdj7q5uAox-SRHe5C8yL8QrFsXvYVj0zwg",
    coordinates: { lat: 43.450, lng: 70.750 },
  },
  {
    name: "Тентек өзені",
    region: "Алтай, ШҚО",
    description: "Бұл жердін ауасы мен табиғаты тамсандырады.",
    image:
      "https://yastatic.net/naydex/yandex-search/Iqbj8D069/0cff6elF/TX2pSBjielbP9CkkejN0PKw61m_baqXRdj0BLSk9h_2uFFiJXDv_GAduguCcsgtJGpVpHjZZUJJgqudgvz_dlLgc2XkMJg53ChE9Jc9z9Az8GwO76ntgcTPspQjp2YdIfvFdj7q5uAox-SRHe5C8yL8QrFsXvYVj0zwg",
    coordinates: { lat: 49.000, lng: 86.000 },
  },
  {
    name: "Бөкен өзені",
    region: "Қарағанды облысы",
    description: "Ерекше тамаша өзендердін бірі.",
    image:
      "https://avatars.mds.yandex.net/i?id=e591bd8f0fe55bb94dce6d6da6cd2ab2e1b24190-5540534-images-thumbs&n=13",
    coordinates: { lat: 48.600, lng: 73.800 },
  },
  {
    name: "Күршім өзені",
    region: "ШҚО",
    description: "Өте ыңғайлы, табиғаты мол өзен.",
    image:
      "https://avatars.mds.yandex.net/i?id=ebcec771827233ebb2c28e3883105bf2186f3d80-5236457-images-thumbs&n=13",
    coordinates: { lat: 49.500, lng: 86.100 },
  },
];

function Home() {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleOpen = (place) => {
    setSelectedPlace(place);
    setShowModal(true);
  };

  const handleClose = () => {
    setSelectedPlace(null);
    setShowModal(false);
  };

  return (
    <div className="container">
      <header>
        <h1>Әсем Жерлер</h1>
        <p>Қазақстандағы танымал емес, бірақ керемет табиғи жерлер</p>
      </header>

      <section>
        <h2>Көлдер мен өзендер</h2>
        {places.map((place, index) => (
          <div
            className="place-card"
            key={index}
            onClick={() => handleOpen(place)}
            style={{ cursor: "pointer" }}
          >
            <img src={place.image} alt={place.name} className="place-img" />
            <div className="place-info">
              <h3>{place.name}</h3>
              <p>
                <strong>Өңірі:</strong> {place.region}
              </p>
              <p>{place.description}</p>
              <Qazaqmap coordinates={place.coordinates} />
            </div>
          </div>
        ))}
      </section>

      <footer>
        <p>© 2025 Әсем Жерлер | Байланыс: @Hukfw🔥</p>
      </footer>

      <Modal show={showModal} onClose={handleClose} place={selectedPlace} />
    </div>
  );
}

export default Home;
