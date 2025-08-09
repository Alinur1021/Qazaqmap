import React, { useState } from "react";
import Modal from "./Modal";
import Qazaqmap from "./Qazaqmap";
import "./index.css";

const places = [
  {
    name: "Аманқарағай орманы",
    region: "Қостанай облысы",
    description: "Қарағай, қайың және жөке ағаштары бар Қазақстандағы ең үлкен ормандардың бірі.",
    image: "https://yastatic.net/naydex/yandex-search/NjmyC8517/36beb3HV/419MpuPtaqWArMCLVqE3rycJPJpIQ-6-M-wUBNr-aiQTy0g0QBVWgBuHvW4HRbg2-fnq7qGmiwXinfrKV3HldEYbaTf3KS4UFUmkqrPht593KOlOeVIrHnY9sCEfb1_R8yvNZ5a3Ede9NQ5c1VJf4jy5Gvu1Fxuh1Dsg",
    coordinates: { iat: 52.6634, lng: 64.1731 }
  },
  {
    name: "Зеренді орманы",
    region: "Ақмола облысы",
    description: "Көлдермен қоршалған, тыныш табиғи аймақ, қарағай мен қайың араласқан орман.",
    image: "https://avatars.mds.yandex.net/i?id=8a50e0e9ac95992319dc361dbc13034cee80f091-5650576-images-thumbs&n=13",
    coordinates: { lat: 52.9955, lng: 68.0274 }
  },
  {
    name: "Қатонқарағай орманы",
    region: "ШҚО",
    description: "Қазақстандағы ең ірі ұлттық парктегі қалың шырша, самырсын мен балқарағайлы орман.",
    image: "https://avatars.mds.yandex.net/i?id=fc5cb613565da180d37bb803bf752c821f396d0b-5870336-images-thumbs&n=13",
    coordinates: { lat: 49.1726, lng: 85.6128 }
  },
  {
    name: "Баянауыл орманы",
    region: "Павлодар облысы",
    description: "Гранит таулар арасында орналасқан қарағайлы орман, табиғи көлдермен үйлескен.",
    image: "https://avatars.mds.yandex.net/i?id=f49546bd8a13ca9240067701ce1dfaf079d71a96-5255595-images-thumbs&n=13",
    coordinates: { lat: 50.8076, lng: 75.7030 }
  },
  {
    name: "Көкшетау орманы",
    region: "Ақмола облысы",
    description: "Шыршалы және қарағайлы орман, Бурабай ұлттық паркімен қатар орналасқан.",
    image: "https://avatars.mds.yandex.net/i?id=bba55e899c51b93fddcf4f6e0727e3c4c2050156-5219960-images-thumbs&n=13",
    coordinates: { lat: 53.0833, lng: 69.4000 }
  },
  {
    name: "Шалқар-Имантау орманы",
    region: "Солтүстік Қазақстан",
    description: "Ормандар мен көлдердің қосындысы, тынығуға және жаяу серуендеуге ыңғайлы орын.",
    image: "https://avatars.mds.yandex.net/i?id=f1e8fc96e69ae08e228de34ba5bb83a020d31e2d-6612593-images-thumbs&n=13",
    coordinates: { lat: 53.6340, lng: 66.9872 }
  },
  {
    name: "Жалаулы орманы",
    region: "Ақтөбе облысы",
    description: "Сирек кездесетін табиғи шөлді-орманды аймақ. Жайылмалы өсімдіктер мен шағын тоғайлар бар.",
    image: "https://avatars.mds.yandex.net/i?id=c4d74a1d60d0ae8b076346382c273471877a51fd-10933531-images-thumbs&n=13",
    coordinates: { lat: 48.9711, lng: 56.4417 }
  },
  {
    name: "Тарбағатай орман алқабы",
    region: "ШҚО",
    description: "Орман мен дала зонасы қиылысып жатқан аймақ. Табиғи әртүрлілік жоғары.",
    image: "https://visiteast.kz/assets/files/gallery/1835/865442ebc4e63b12c7b29d83db24f12d5b6750fa.jpg",
    coordinates: { lat: 47.9012, lng: 82.5520 }
  },
  {
    name: "Іле Алатауының орманды бөлігі",
    region: "Алматы облысы",
    description: "Тау бөктерлеріндегі шыршалы ормандар, альпілік шалғындармен астасқан.",
    image: "https://avatars.mds.yandex.net/i?id=2db34201b35091dc7bb93125506a61943d3aedb9-5233360-images-thumbs&n=13",
    coordinates: { lat: 43.1756, lng: 77.0850 }
  },
  {
    name: "Ерейментау орманы",
    region: "Ақмола облысы",
    description: "Шоқылы жазық пен тоғайлы ормандар үйлескен табиғи аймақ.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Buiratau._Zhaushoky-2.jpg/1200px-Buiratau._Zhaushoky-2.jpg",
    coordinates: { lat: 51.6540, lng: 69.7666 }
  }
];

function Orman() {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = (place) => {
    setSelectedPlace(place);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPlace(null);
  };

  return (
    <div className="container">
      <header>
        <h1>Ормандар</h1>
        <p>Қазақстанның көркем орманды аймақтары</p>
      </header>

      <section>
        <div className="grid">
          {places.map((place, index) => (
            <div key={index} className="place-card" onClick={() => handleOpenModal(place)}>
              <img src={place.image} alt={place.name} className="place-img" />
              <div className="place-info">
                <h3>{place.name}</h3>
                <p><strong>Өңірі:</strong> {place.region}</p>
                <p>{place.description.slice(0, 80)}...</p>
                <Qazaqmap coordinates={place.coordinates} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Modal show={showModal} onClose={handleCloseModal} place={selectedPlace} />

      <footer>
        <p>© 2025 Әсем Жерлер | Байланыс: @Hukfw🔥</p>
      </footer>
    </div>
  );
}

export default Orman;
