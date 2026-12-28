import { useState, useEffect, useRef } from "react";
import netflix_logo from "./assets/netflix_logo.png";
import bar from "./assets/bar.jpeg";
import film1 from "./assets/film1.jpg";
import film2 from "./assets/film2.jpg";
import film3 from "./assets/film3.jpg";
import film4 from "./assets/film4.jpg";
import film5 from "./assets/film5.jpg";
import film6 from "./assets/film6.jpg";
import film7 from "./assets/film7.jpg";
import film8 from "./assets/film8.jpg";
import "./App.css";

function Header() {
  const [translate, setTranslate] = useState(false);
  const [translateClass, setTranslateClass] = useState("");
  const translateWrapper = useRef(null);

  useEffect(() => {
    function translateWhiteBorder(event) {
      if (
        translateWrapper.current &&
        !translateWrapper.current.contains(event.target)
      ) {
        setTranslateClass("");
        setTranslate(false);
      }
    }
    document.addEventListener("pointerdown", translateWhiteBorder);

    return () => {
      document.removeEventListener("pointerdown", translateWhiteBorder);
    };
  }, []);
  return (
    <>
      <div className="header">
        <img src={netflix_logo} id="logo" />
        <div className="header-right">
          <div className="translation-wrapper" ref={translateWrapper}>
            <button
              id="translation"
              className={translateClass}
              onClick={() => {
                setTranslate((prev) => !prev);
                setTranslateClass("show-up");
              }}
            >
              Terjemahkan
            </button>
            <div
              className={
                translate ? "languages-option show-up" : "languages-option"
              }
            >
              <p>Bahasa Indonesia</p>
              <p>English</p>
            </div>
          </div>
          <div id="masuk">Masuk</div>
        </div>
      </div>
    </>
  );
}

function Promo() {
  return (
    <>
      <div className="promo">
        <div className="subPromo center">
          <h1>Film dan serial TV tanpa batas, dan lebih banyak lagi</h1>
        </div>
        <div className="subPromo center down">
          <p>Harga mulai dari Rp54.000. Batalkan kapan pun.</p>
        </div>

        <div className="subPromo center down">
          <p>
            Siap menonton? Masukkan email untuk membuat atau memulai lagi
            keanggotaanmu.
          </p>
        </div>
      </div>
      <div className="center alamatMulai">
        <input type="text" placeholder="Alamat email" />
        <div id="mulai">Mulai &gt;</div>
      </div>
    </>
  );
}

function Film() {
  const films = [
    { id: 1, src: film1, alt: "film1", genre: "horror" },
    { id: 2, src: film2, alt: "film2", genre: "horror" },
    { id: 3, src: film3, alt: "film3", genre: "horror" },
    { id: 4, src: film4, alt: "film4", genre: "horror" },
    { id: 5, src: film5, alt: "film5", genre: "horror" },
    { id: 6, src: film6, alt: "film6", genre: "horror" },
    { id: 7, src: film7, alt: "film7", genre: "horror" },
    { id: 8, src: film8, alt: "film8", genre: "horror" },
  ];
  return (
    <>
      <div className="bottom">
        <div className="daftar-film">
          {films.map((filmsParameter) => (
            <img
              key={filmsParameter.id}
              src={filmsParameter.src}
              alt={filmsParameter.alt}
              genre={filmsParameter.genre}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <Promo />
      <img className="bar" src={bar} alt="bar" />
      <h2 className="h2-daftar-film">Daftar Film</h2>
      <Film />
    </>
  );
}

export default App;
