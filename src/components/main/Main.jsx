import "./main.css";
import React from "react";

// IMAGES BELOW
import AQSHIcon from "../../assets/images/aqsh.png";
import CalendarIcon from "../../assets/images/calendar-line.svg";
import KafolatIcon from "../../assets/kafolat.png";
import IIBIcon from "../../assets/images/damas.png";
import OdamIcon from "../../assets/images/odam.png";
import RateIcon from "../../assets/images/rate.png";
import YangiliklarIcon from "../../assets/images/yangiliklar.png";
import ItIcon from "../../assets/images/it.png";
import NavoiyIcon from "../../assets/images/navoiy.png";
import VideoIcon from "../../assets/images/News cover.png";
import UzbIcon from "../../assets/images/uzb.png";
import GazaIcon from "../../assets/images/gaza.png";
import TillaIcon from "../../assets/images/tilla.png";
import HijozIcon from "../../assets/images/hijoz.png";
import UrushIcon from "../../assets/images/urush.png";
import PutinIcon from "../../assets/images/putin.png";
import DashtIcon from "../../assets/images/dasht.png";
import ChineseIcon from "../../assets/images/chinese.png";
import ImamIcon from "../../assets/images/imam.png";
import UzbekistanIcon from "../../assets/images/uzbekistan.png";
import FifaIcon from "../../assets/images/fifa.png";
import TargetIcon from "../../assets/images/target.png";
import FabioIcon from "../../assets/images/fabio.png";
import ShakhramIcon from "../../assets/images/shakhram.png";
import PopulationIcon from "../../assets/images/population.png";
import DeputyIcon from "../../assets/images/deputy.png";
import KitobIcon from "../../assets/images/kitob.png";
import StudyIcon from "../../assets/images/study.png";
import HistoricIcon from "../../assets/images/historic.png";

function Main() {
  return (
    <div>
      <div className="main-content container">
        <div className="left-side">
          <div className="main-news">
            <div className="main-news-img">
              <img src={AQSHIcon} alt="date"/>
            </div>
            <div className="main-news-info">
              <h2>
                AQSH Eron bilan muzokaralarda bir haftalik tanaffus e'lon qildi
              </h2>
              <p>
                AQSH prezidenti Donald Tramp Eron oliy rahnamosi Ali Xomaneyning
                dafn marosimi munosabati bilan Vashington Tehron bilan olib
                borilayotgan muzokaralarda bir haftalik tanaffus e'lon qilganini
                ma'lum qildi...
              </p>
              <span className="date">
                <img src={CalendarIcon} width={15} alt="Date"/> Bugun, 10:52
              </span>
            </div>
          </div>

          <div className="sub-news-list">
            <div className="sub-card">
              <img src={KafolatIcon} alt="Sub" />
              <h4>
                "KAFOLAT sug'urta kompaniyasi" AJ – Xalqaro ishonchning yuqori
                darajasi
              </h4>
              <span className="tag-ad">Reklama</span>
              <span className="tag-date">Kecha, 19:30</span>
            </div>
            <div className="sub-card">
              <img src={IIBIcon} alt="Sub" />
              <h4>Qashqadaryoda yuk mashinasi 9 ta avtomobilni urib ketdi</h4>
              <span className="tag-date">Bugun, 09:59</span>
            </div>
            <div className="sub-card">
              <img src={OdamIcon} alt="Sub" />
              <h4>
                Toshkentda IIB xodimi va kursant cho'kayotgan yigitni qutqarib
                qoldi
              </h4>
              <span className="tag-date">Kecha, 21:52</span>
            </div>
            <div className="sub-card">
              <img src={RateIcon} alt="Sub" />
              <h4>Xalq banking xalqaro reytinglari ko'tarildi</h4>
              <span className="tag-ad">Reklama</span>
              <span className="tag-date">Kecha, 18:00</span>
            </div>
          </div>

          <div className="block-category">
            <h3 className="title-block">O'zbekiston</h3>
            <div className="category-content">
              <div className="big-item">
                <img src={ItIcon} alt="Uzbekistan News" />
                <h4>
                  Toshkentda itlarni tayoq bilan urib o'ldirgan veterinar 7
                  sutka qamaldi
                </h4>
                <p>
                  Fuqaroga jonivorlarga nisbatan zo'ravonlik qilishda yordam
                  bergan ikki shaxs esa bazaviy hisoblash miqdorining 10
                  baravari miqdorida jarimaga tortilgan...
                </p>
              </div>
              <div className="small-list">
                <div className="small-item">
                  <img src={IIBIcon} alt="thumb" />
                  <div>
                    <h5>Toshkentdagi "O'rikzor" bozorida yong'in chiqdi</h5>
                    <span className="tag-date">Bugun, 08:47</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={OdamIcon} alt="thumb" />
                  <div>
                    <h5>
                      Qurilish sohasidagi normativ hujjatlarni ishlab chiqish
                      tartibi belgilandi
                    </h5>
                    <span className="tag-date">Bugun, 07:50</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={YangiliklarIcon} alt="thumb" />
                  <div>
                    <h5>
                      Qurilish sohasidagi normativ hujjatlarni ishlab chiqish
                      qiymati yagona tartib asosida belgilanadi
                    </h5>
                    <span className="tag-date">Kecha, 23:33</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={NavoiyIcon} alt="thumb" />
                  <div>
                    <h5>
                      Navoiyda uch kishining o'limiga sabab bo'lgan avtobus
                      haydovchisiga hukm o'qildi
                    </h5>
                    <span className="tag-date">Kecha, 23:33</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="block-category">
            <h3 className="title-block">Dunyo</h3>
            <div className="category-content">
              <div className="small-list">
                <div className="small-item">
                  <img src={GazaIcon} alt="thumb" />
                  <div>
                    <h5>
                      Gaza Peace Council fund reports no donor contributions
                      four months...
                    </h5>
                    <span className="tag-date">22:48 / 29.05.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={OdamIcon} alt="thumb" />
                  <div>
                    <h5>
                      Kyrgyzstan to receive $305mn loan for China–
                      Kyrgyzstan–Uzbekistan...
                    </h5>
                    <span className="tag-date">12:24 / 25.05.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={YangiliklarIcon} alt="thumb" />
                  <div>
                    <h5>
                      ADB plans $70bn in energy and digital initiatives to boost
                      regional...
                    </h5>
                    <span className="tag-date">13:40 / 03.05.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={NavoiyIcon} alt="thumb" />
                  <div>
                    <h5>
                      Power play or status: The discussion about CPC is resumed
                      Russia
                    </h5>
                    <span className="tag-date">20:01 / 08.04.2026</span>
                  </div>
                </div>
              </div>
              <div className="big-item">
                <img src={UzbIcon} alt="Uzbekistan News" />
                <h4>
                  Uzbekistan delegation to attend Ayatollah Ali Khamenei
                  farewell ceremonies in Iran
                </h4>
                <p>
                  Delegations from more than 30 countries, including Uzbekistan,
                  are expected to attend the official farewell ceremonies for
                  Ayatollah Ali Khamenei in Iran
                </p>
              </div>
            </div>
          </div>

          <div className="block-category">
            <h3 className="title-block" style={{ fontSize: "25px" }}>
              Daryo+
            </h3>
            <div className="category-content">
              <div className="big-item">
                <img src={TillaIcon} alt="Uzbekistan News" />
                <h4>
                  Tilla ichki kiyimlardan devor ichiga berkitilgan
                  millionlargacha: Iroqni larzaga solgan operatsiya ortida nima
                </h4>
                <p>
                  Bagʻdoddagi shov-shuvli reydlar yuzlab million dollarlik
                  yashirin boyliklarni oshkor qildi. Ammo voqealar zanjiri oddiy
                  korrupsiya ishidan koʻra ancha
                </p>
              </div>
              <div className="small-list">
                <div className="small-item">
                  <img src={HijozIcon} alt="thumb" />
                  <div>
                    <h5>
                      Hijoz temiryoʻli qaytmoqda: Turkiya Yaqin Sharqning yangi
                      logistika?
                    </h5>
                    <span className="tag-date">08:47 / 08.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={UrushIcon} alt="thumb" />
                  <div>
                    <h5>
                      Urush dahshatini Rossiya ichiga tashigan qurol: Ukraina
                      arsenalida...
                    </h5>
                    <span className="tag-date">07:50 / 09.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={PutinIcon} alt="thumb" />
                  <div>
                    <h5>
                      Putinning “toj javohiri”: Ukraina Qrimni qaytarishga
                      qanchalik yaqin?
                    </h5>
                    <span className="tag-date">23:33 / 10.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={DashtIcon} alt="thumb" />
                  <div>
                    <h5>
                      40 askardan boshlangan yoʻl: Temuriylar saltanatini
                      qulatgan...
                    </h5>
                    <span className="tag-date">21:24 / 11.02.2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="block-category">
            <h3 className="title-block" style={{ fontSize: "25px" }}>
              Lifestyle va Madaniyat
            </h3>
            <div className="category-content">
              <div className="big-item">
                <img src={ChineseIcon} alt="Uzbekistan News" />
                <h4>
                  Chinese woman offers apartment in Shanghai as reward to
                  whoever finds her son who was lost 26 years ago
                </h4>
                <p>
                  55-year-old Tang Weihua from China has been searching for her
                  missing son for 26 years. She has offered her city apartment
                  as a reward for…
                </p>
              </div>
              <div className="big-item">
                <img src={ImamIcon} alt="Uzbekistan News" />
                <h4>
                  Imam Al-Bukhari and Sukarno: A cross- cultural journey
                  supported by global philanthropy 
                </h4>
                <p>
                  Imam Al-Bukhari and Sukarno, a theatrical-musical production
                  celebrating the shared cultural heritage of Indonesia and
                  Uzbekistan, had its world premiere in…
                </p>
              </div>
              {/* <div className="small-list">
                <div className="small-item">
                  <img src={HijozIcon} alt="thumb" />
                  <div>
                    <h5>
                      Hijoz temiryoʻli qaytmoqda: Turkiya Yaqin Sharqning yangi
                      logistika?
                    </h5>
                    <span className="tag-date">08:47 / 08.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={UrushIcon} alt="thumb" />
                  <div>
                    <h5>
                      Urush dahshatini Rossiya ichiga tashigan qurol: Ukraina
                      arsenalida...
                    </h5>
                    <span className="tag-date">07:50 / 09.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={PutinIcon} alt="thumb" />
                  <div>
                    <h5>
                      Putinning “toj javohiri”: Ukraina Qrimni qaytarishga
                      qanchalik yaqin?
                    </h5>
                    <span className="tag-date">23:33 / 10.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={DashtIcon} alt="thumb" />
                  <div>
                    <h5>
                      40 askardan boshlangan yoʻl: Temuriylar saltanatini
                      qulatgan...
                    </h5>
                    <span className="tag-date">21:24 / 11.02.2026</span>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          <div className="block-category">
            <h3 className="title-block" style={{ fontSize: "25px" }}>
              Sport
            </h3>
            <div className="category-content">
              <div className="big-item">
                <img src={UzbekistanIcon} alt="Uzbekistan News" />
                <h4>
                  Uzbekistan players reflect on historic World Cup debut after
                  group-stage exit
                </h4>
                <p>
                  Uzbekistan captain Eldor Shomurodov and forward Igor Sergeev
                  described the country's first FIFA World Cup as a valuable
                  learning experience, saying the…
                </p>
              </div>
              <div className="small-list">
                <div className="small-item">
                  <img src={FifaIcon} alt="thumb" />
                  <div>
                    <h5>
                      FIFA appoints Uzbek refereeing team for Algeria vs Austria
                      World Cup
                    </h5>
                    <span className="tag-date">08:47 / 08.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={TargetIcon} alt="thumb" />
                  <div>
                    <h5>
                      Uzbekistan targets strong start in first-ever World Cup
                      match
                    </h5>
                    <span className="tag-date">07:50 / 09.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={FabioIcon} alt="thumb" />
                  <div>
                    <h5>
                      Fabio Cannavaro aims to join exclusive World Cup-winning
                      coach
                    </h5>
                    <span className="tag-date">23:33 / 10.02.2026</span>
                  </div>
                </div>
                <div className="small-item">
                  <img src={ShakhramIcon} alt="thumb" />
                  <div>
                    <h5>
                      Uzbekistan’s Shakhram Giyasov suffers first professional
                      defea
                    </h5>
                    <span className="tag-date">21:24 / 11.02.2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="right-side">
          <div className="widget">
            <img src={YangiliklarIcon} alt="yangiliklar icon" />
            <h3 className="widget-title">So'nggi yangiliklar</h3>
            <ul className="side-list">
              <li>
                <p className="side-text">
                  Qorinni yo'qotadi, metabolizmni tezlashtiradi: ortiqcha
                  yog'larni eritish xususiyatiga ega bo'lgan ko'katlar
                </p>
                <span>Bugun, 11:30</span>
              </li>
              <li>
                <p className="side-text">
                  Toshkentda itlarni tayoq bilan urib o'ldirgan veterinar 7
                  sutka qamaldi
                </p>
                <span>Bugun, 11:15</span>
              </li>
              <li>
                <p className="side-text">
                  Misrlik himoyachi g'aroyib natija evaziga Jahon chempionatlari
                  tarixiga kirdi
                </p>
                <span>Bugun, 11:05</span>
              </li>
              <li>
                <p className="side-text">
                  AQSH Eron bilan muzokaralarda bir haftalik tanaffus e'lon
                  qildi
                </p>
                <span>Bugun, 10:52</span>
              </li>
              <li>
                <p className="side-text">
                  Eron AQSH va Isroil zarbalari oqibatida zarar ko'rgan YUNESKO
                  merosi obyektlarini namoyish etdi (foto)
                </p>
                <span>Bugun, 10:31</span>
              </li>
              <li>
                <p className="side-text">
                  Turkiyaning ajoyib manzaralarida suratga olingan mashhur
                  seriallar (foto)
                </p>
                <span>Bugun, 10:23</span>
              </li>
            </ul>
          </div>

          <div className="widget">
            <h3 className="widget-title">Mashhur teglar</h3>
            <div className="tag-cloud">
              <span>Dunyo</span>
              <span>O'zbekiston</span>
              <span>Iqtisodiyot</span>
              <span>Sport</span>
              <span>Pul</span>
              <span>Texnologiya</span>
              <span>Futbol</span>
              <span>Kino</span>
            </div>
          </div>

          <div className="widget" style={{ margin: "20px 0" }}>
            <h3 className="widget-title">Tavsiyalar</h3>
            <ul className="side-list-maqola side-list">
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Sevinch Mo‘minova 44 yoshda: Oxunjon Madaliyev sabab san’atga
                  qadam qo‘ygan,…
                </p>
              </li>
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Tilla ichki kiyimlardan devor ichiga berkitilgan
                  millionlargacha: Iroqni larzaga
                </p>
              </li>
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Qarishga qarshi 2,5 ming dollarlik inyeksiya: Pokistonda
                  shifoxonalardan homila…
                </p>
              </li>
            </ul>
          </div>

          <div className="widget" style={{ margin: "20px 0" }}>
            <h3 className="widget-title">Avto</h3>
            <ul className="side-list-maqola side-list">
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Uzbekistan’s car sales increase 6.4% in February 2026
                </p>
              </li>
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Uzbekistan’s electric vehicle imports jump sixfold in early
                  2026
                </p>
              </li>
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Uzbekistan sees $8.3bn in foreign investment as economy grows
                  in early 2026
                </p>
              </li>
              <li>
                <span
                  className="maqola"
                  style={{ color: "blue", fontWeight: "500", fontSize: "14px" }}
                >
                  Maqola
                </span>
                <p
                  className="side-text"
                  style={{
                    fontWeight: "700",
                    margin: "20px 0",
                    fontSize: "17px",
                  }}
                >
                  Uzbekistan issues $1bn soum- denominated international bonds
                  at 12.25%
                </p>
              </li>
            </ul>
          </div>

          <div className="widget">
            <h3 className="widget-title">Mashhur teglar</h3>
            <div className="tag-cloud">
              <span>Dunyo</span>
              <span>O'zbekiston</span>
              <span>Iqtisodiyot</span>
              <span>Sport</span>
              <span>Pul</span>
              <span>Texnologiya</span>
              <span>Futbol</span>
              <span>Kino</span>
            </div>
          </div>
        </div>
      </div>
      <div className="video-box">
        <div
          className="video-content container"
          style={{ position: "relative" }}
        >
          <img src={VideoIcon} alt="video-icon" />
          <span className="play-icon">▶</span>
          <h4>"Hantavirusga qarshi vaksina yo'q" — Nurmat Otabekov</h4>
        </div>
      </div>

      <div className="block-category container">
        <h3
          className="title-block"
          style={{ fontSize: "25px", margin: "50px 0 30px 0" }}
        >
          Pul va Shou-biznes
        </h3>
        <div className="category-content">
          <div className="big-item">
            <img src={PopulationIcon} alt="Uzbekistan News" />
            <h4>
              Uzbekistan’s population sells $6bn in foreign currency to banks in
              1Q26
            </h4>
            <p>
              Uzbekistan’s population significantly increased foreign currency
              activity in early 2026, selling around $6bn to banks amid higher
              remittances,…
            </p>
          </div>
          <div className="big-item">
            <img src={DeputyIcon} alt="Uzbekistan News" />
            <h4>
              Uzbek Deputy Minister's criticism sparks controversy over X-Factor
              show
            </h4>
            <p>
              Renowned singer Shuhrat Daryo echoed the deputy minister's
              sentiments, expressing his disappointment for Uzbek art and the
              nation as a…
            </p>
          </div>
        </div>
      </div>

      <div className="block-category container">
        <h3
          className="title-block"
          style={{ fontSize: "25px", margin: "50px 0 30px 0" }}
        >
          Kitob, Talim va Sayohat
        </h3>
        <div className="category-content">
          <div className="big-item">
            <img src={KitobIcon} alt="Uzbekistan News" />
            <h4>
              Kitob bayramlari va taqdimotlar: O‘zbekistonda an’anaviy tarzda
              o‘tkaziladigan "Kitob bayrami" tadbirlari, yangi nashr etilgan
              ensiklopediya va asarlar taqdimoti
            </h4>
            <p>
              Tavsiyalar va tanlovlar: Kitobxon yoshlarni qo‘llab-quvvatlashga
              qaratilgan "Top-100 kitobxon" kabi tanlovlar va hayotiy
              muammolarni hal qilishga yordam beruvchi eng sara asarlar
              ro‘yxati.
            </p>
          </div>
          <div className="big-item">
            <img src={StudyIcon} alt="Uzbekistan News" />
            <h4>
              Uzbekistan, South Korea to expand academic ties with focus on
              engineering, green economy, and student mobility 
            </h4>
            <p>
              Uzbekistan professor bridges cultures and fosters innovation at
              University of Missouri Uzbekistan professor bridges cultures and
              fosters innovation at University of Missouri 
            </p>
          </div>
          <div className="big-item">
            <img src={HistoricIcon} alt="Uzbekistan News" />
            <h4>
              Uzbekistan hits historic milestone with over 1mn foreign tourists
              in April 2025 
            </h4>
            <p>
              UAE denies ban on entry of Uzbek citizens amid online rumors 
              Saudi Arabia suspends e-visa services for Uzbek citizens  
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
