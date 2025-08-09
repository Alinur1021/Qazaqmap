import React, { useState } from "react";
import Qazaqmap from "./Qazaqmap";
import Modal from "./Modal";
import "./index.css";

const places = [
  {
    name: "Отар ауылы",
    region: "Алматы облысы, Жамбыл ауданы",
    description: "Отар ауылының табиғаты — шексіз тыныштық пен кеңдік мекені.",
    image: "https://avatars.mds.yandex.net/i?id=fd9b01a0ca21cd6bd9f617996f72a81d7fca1b52-4012087-images-thumbs&n=13",
    coordinates: { lat: 42.939, lng: 78.315 },
  },
  {
    name: "Қарбастау ауылы",
    region: "Жамбыл облысы",
    description: "Табиғаты — мөлдір бастау, ажарлы ағаштар мен тыныш тоғандар сыйлайды.",
    image: "https://avatars.mds.yandex.net/i?id=42f4733aa5d31d517d04ff00b822ccf8f7692008-10811933-images-thumbs&n=13",
    coordinates: { lat: 50.696, lng: 75.872 },
  },
  {
    name: "Қатонқарағай ауылы",
    region: "ШҚО",
    description: "Алтай етегіндегі орманды, таулы және таза ауа мекені.",
    image: "https://avatars.mds.yandex.net/i?id=a9abf67b33c6b8d488fbb86e811779d4a3ed2ff2-5434080-images-thumbs&n=13",
    coordinates: { lat: 48.720, lng: 86.550 },
  },
  {
    name: "Терісаққан ауылы",
    region: "Ұлытау облысы",
    description: "Өзені, этнофестивалдері және табиғи тыныштығымен ерекшеленетін ауыл.",
    image: "https://massaget.kz/userdata/uploads/u64248/1497257101_l.jpg",
    coordinates: { lat: 49.100, lng: 66.700 },
  },
  {
    name: "Лепсі ауылы",
    region: "Жетісу облысы, Кеген ауданы",
    description: "Лепсі өзені мен Жасылкөл маңындағы экотуристік ауыл.",
    image: "https://avatars.mds.yandex.net/i?id=590d302cbaaef632148ced3027e54206-5288839-images-thumbs&n=13",
    coordinates: { lat: 46.900, lng: 82.800 },
  },
  {
    name: "Сырымбет ауылы",
    region: "СҚО",
    description: "Шоқан Уәлихановтың балалық шағы өткен тарихи ауыл.",
    image: "https://avatars.mds.yandex.net/i?id=c683853073c0558112f0da3dd95b4e1b61566fd8-8428027-images-thumbs&n=13",
    coordinates: { lat: 52.550, lng: 69.800 },
  },
  {
    name: "Ақбастау ауылы",
    region: "Түркістан облысы",
    description: "Қаратау бөктеріндегі тыныш ауыл, жайлы табиғатымен.",
    image: "https://i.ytimg.com/vi/UV3kGp_z_bk/maxresdefault.jpg",
    coordinates: { lat: 43.480, lng: 70.210 },
  },
  {
    name: "Қайынды ауылы",
    region: "Алматы облысы",
    description: "Қайыңды көлінің жанындағы көркем тау ауылы.",
    image: "https://informburo.kz/storage/photos/127/61bdcf49666e3.jpg",
    coordinates: { lat: 42.987, lng: 78.320 },
  },
  {
    name: "Саты ауылы",
    region: "Жетісу облысы, Кеген ауданы",
    description: "Көлсай мен Қайыңды аралығындағы экотуристік ауыл.",
    image: "https://someplace.kz/images/blogimages/272/ths-lyubovyu-iz-kazakhstana-rassvet-nad-aulom-saty-ozero-kaindy18.jpg",
    coordinates: { lat: 42.940, lng: 78.370 },
  },
  {
    name: "Жансүгіров ауылы",
    region: "Жетісу облысы, Ақсу ауданы",
    description: "Ілияс Жансүгіровтің туған жері, табиғаты мен тарихы бай ауыл.",
    image: "https://avatars.mds.yandex.net/i?id=dda97b58561460e43c6331aa7791b20c6b0a36e1-7863956-images-thumbs&n=13",
    coordinates: { lat: 45.500, lng: 79.800 },
  },
];

function Auyldar() {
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
        <h1>Ауылдар</h1>
        <p>Қазақстандағы табиғаты көркем ауылдар</p>
      </header>

      <section>
        <h2>Ұсынылған ауылдар</h2>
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
              <p><strong>Өңірі:</strong> {place.region}</p>
              <p>{place.description}</p>
              <Qazaqmap coordinates={place.coordinates} />
            </div>
          </div>
        ))}
      </section>

      <footer>
        <p>© 2025 Әсем Жерлер | Байланыс: @Hukfw🔥</p>
      </footer>

      {/* Модал терезе */}
      <Modal show={showModal} onClose={handleClose} place={selectedPlace} />
    </div>
  );
}

export default Auyldar;
