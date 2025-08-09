import React, { useState } from "react";
import Qazaqmap from "./Qazaqmap";
import Modal from "./Modal";
import "./index.css";

const places = [
  {
    name: "Сайрам-Өгем тауы",
    region: "Түркістан облысы",
    description: "Жабайы табиғаты мен биік жоталарымен ерекшеленетін тау жотасы.",
    image: "https://avatars.mds.yandex.net/i?id=f4fa5e1d511ac8e0ec4f86ad23b1248dc26e5aa9-3949238-images-thumbs&n=13",
    coordinates: { lat: 42.305, lng: 69.900 }
  },
  {
    name: "Текелі тауы",
    region: "Жетісу облысы",
    description: "Текелі қаласы маңындағы көркем тау жотасы.",
    image: "https://avatars.mds.yandex.net/i?id=c7d0b9f363faaa21c6bc7e1b561fcb962288c85c-5672854-images-thumbs&n=13",
    coordinates: { lat: 44.832, lng: 78.826 }
  },
  {
    name: "Мұзбел тауы",
    region: "Қарағанды – Ұлытау",
    description: "Қарағанды мен Ұлытау арасында орналасқан биік және қатал климатты тау.",
    image: "https://krisha-photos.kcdn.online/content/c8/633559cb2bc27773732-.jpg",
    coordinates: { lat: 48.420, lng: 66.570 }
  },
  {
    name: "Ащысай тауы",
    region: "Түркістан облысы",
    description: "Кентау маңындағы көркем тау сілемі.",
    image: "https://yastatic.net/naydex/yandex-search/NjmyC8568/36beb3HV/419MpuPtaqWArMCLVqE3rycJPJpIQ-6-M-wUBN_rCnSWm63B5SU24Bvi6OsiVa0j7LzarrGD2zUyzV_qQjEVdENrCZI3KV609emE2pJl99-3SMgrnMPqz_bMpXVvrotkphsNQVa28deM5A-NZbK_kU056lukwn_wxmspU",
    coordinates: { lat: 43.500, lng: 68.500 }
  },
  {
    name: "Қарқара тауы",
    region: "Жетісу облысы",
    description: "Қарқара жайлауы жанында орналасқан биік тау жотасы.",
    image: "https://avatars.mds.yandex.net/i?id=9d2f2a0cc703e4e3e08ef00d8e3ceaaa7c1e0ece-5906867-images-thumbs&n=13",
    coordinates: { lat: 42.720, lng: 80.000 }
  },
  {
    name: "Үлкен Боғда тауы",
    region: "ШҚО",
    description: "Қытай шекарасындағы ерекше ландшафты биік тау.",
    image: "https://avatars.mds.yandex.net/i?id=8f8c9d367e333101cc389bc087b5f0b1145315db-9234742-images-thumbs&n=13",
    coordinates: { lat: 47.300, lng: 85.600 }
  },
  {
    name: "Баянтау",
    region: "Солтүстік Қазақстан, Айыртау ауданы",
    description: "Шоқылы жазықты келбеті бар көркем тау.",
    image: "https://avatars.mds.yandex.net/i?id=650fc5fea034897a610c3d600999c2e70e14ded8-4314243-images-thumbs&n=13",
    coordinates: { lat: 53.050, lng: 68.620 }
  },
  {
    name: "Ақсу-Жабағылы тауы",
    region: "Түркістан облысы",
    description: "Қазақстандағы ең көне қорықтың біріндегі тау жоталары.",
    image: "https://avatars.mds.yandex.net/i?id=c2c0d500c7a2a4c35a27195914f3ee2f107ed81b-5297573-images-thumbs&n=13",
    coordinates: { lat: 42.300, lng: 70.500 }
  },
  {
    name: "Көкжота тауы",
    region: "Алматы облысы",
    description: "Балқаш маңындағы оқшау тау жотасы.",
    image: "https://avatars.mds.yandex.net/i?id=dbec8e94d631d7d2f735b05a5be003468892f6ad-5434958-images-thumbs&n=13",
    coordinates: { lat: 45.000, lng: 75.000 }
  }
];

function Tauar() {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleOpen = (place) => {
    setSelectedPlace(place);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedPlace(null);
  };

  return (
    <div className="container">
      <header>
        <h1>Тауарлар</h1>
        <p>Қазақстан өңірлерінен шыққан табиғи өнімдер</p>
      </header>

      <section>
        <h2>Ұсынылған тауарлар</h2>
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

      {/* Модал */}
      <Modal show={showModal} onClose={handleClose} place={selectedPlace} />
    </div>
  );
}

export default Tauar;