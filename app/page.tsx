"use client";

import Image from "next/image";
import Footer from "./components/footer";
import { useState } from "react";
import ContactForm from "./components/ContactForm";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const merchItems = [
  {
    name: "Tank Top",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/tank-top.png",
  },
  {
    name: "Camiseta",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/camiseta.png",
  },
  {
    name: "Thermo",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/thermo.png",
  },
  {
    name: "Beach Bag",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/beach-bag.png",
  },
  {
    name: "Mug",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/mug-2.png",
  },
];

const liveShowsBackground =
  "https://admin.imarayulloa.com/wp-content/uploads/2026/12/fondo-shows.png";
const liveShows = [
  {
    title: "IMARAY VS MARKO:",
    date: "18 DICIEMBRE",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/Grupo-9.png",
  },
  {
    title: "SIN ANESTESIA:",
    date: "3 DE OCTUBRE",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/imagen-soldout.png",
  },
  {
    title: "SIN ANESTESIA:",
    date: "7 DE NOVIEMBRE",
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/imagen-soldout.png",
  },
];

const mainHeroSlide = {
  desktopSrc: "https://admin.imarayulloa.com/wp-content/uploads/2026/01/fondo-principal.webp",
  mobileSrc: "",
};

const additionalHeroSlides = [
  {
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/slider-03.png",
    mobileSrc: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/imaray-01.webp",
    alt: "Banner promocional 1",
  },
  {
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/slider-02.png",
    mobileSrc: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/imaray-02.webp",
    alt: "Banner promocional 2",
  },
  {
    src: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/slider-01.png",
    mobileSrc: "https://admin.imarayulloa.com/wp-content/uploads/2026/12/slider-01-1080.ng_.webp",
    alt: "Banner promocional 3",
  },
];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState(false);
  const [activeVideo, setActiveVideo] = useState(false);

  const domain = process.env.WP_PUBLIC_DOMAIN;

  return (
    <main className="overflow-hidden">
      <div className="relative hero h-[70vh] md:h-[85vh]">
        <div className="">
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/logo-imaray.png"
            alt="Logo header"
            width={140}
            height={140}
            className="absolute z-20 md:top-10 md:left-20 top-5 left-5"
          />
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/hamburger-menu.png"
            alt="Logo header"
            width={40}
            height={40}
            className={`absolute z-20 md:top-10 md:right-20 top-5 right-5 ${activeMenu ? "opacity-0" : "opacity-100"} transition-opacity duration-400 cursor-pointer`}
            onClick={() => setActiveMenu(!activeMenu)}
          />
        </div>
        <div
          className={`bg-white absolute w-full h-[70vh] md:h-[85vh] top-0 right-0 md:w-70 pt-12 pl-12 menu transition-transform duration-400 z-30 ${activeMenu ? "translate-x-0" : "translate-x-400"}`}
        >
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/logo-imaray-black.png"
            alt="Logo header"
            width={150}
            height={150}
            className=""
          />
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/cross-ico.png"
            alt="Close icono"
            width={20}
            height={20}
            className="absolute top-5 right-5 cursor-pointer"
            onClick={() => setActiveMenu(false)}
          />
          <div className="pt-12">
            <ul className="text-black font-sans font-bold uppercase text-lg space-y-6">
              <li>
                <a
                  target="_blank"
                  href="https://www.youtube.com/@ImarayUlloaPodcast"
                >
                  Podcast
                </a>
              </li>
              <li>
                <a target="_blank" href="https://www.youtube.com/@ImarayUlloa1">
                  Especial
                </a>
              </li>
              <li>
                <a
                  href="https://app.amazecommerce.com/shop/imarayulloa"
                  target="_blank"
                >
                  Shop
                </a>
              </li>
              <li className="text-purple">
                <a href="mailto:imarobe42@gmail.com">Comprar tickets &#8599;</a>
              </li>
            </ul>
          </div>
        </div>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ enabled: true, delay: 5000, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {additionalHeroSlides.map((slide) => (
            <SwiperSlide key={slide.alt}>
              <div className="relative h-full w-full bg-black">
                {slide.src && (
                  <picture className="absolute inset-0">
                    {slide.mobileSrc && (
                      <source
                        media="(max-width: 767px)"
                        srcSet={slide.mobileSrc}
                      />
                    )}
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </picture>
                )}
              </div>
            </SwiperSlide>
          ))}
          <SwiperSlide>
            <div className="relative h-full">
              <picture className="absolute inset-0">
                {mainHeroSlide.mobileSrc && (
                  <source
                    media="(max-width: 767px)"
                    srcSet={mainHeroSlide.mobileSrc}
                  />
                )}
                <Image
                  src={mainHeroSlide.desktopSrc}
                  alt="Slider principal Imaray Ulloa"
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </picture>
              <Image
                src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/imaray-banner-2.png"
                width={400}
                height={400}
                alt="Imaray Ulloa Foto 1"
                className="absolute right-72 bottom-0 z-1 2xl:h-120 2xl:w-auto 2xl:right-85 hidden md:block"
              />
              <Image
                src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/imaray-banner-1.png"
                width={310}
                height={310}
                alt="Imaray Ulloa Foto 2"
                className="absolute right-0 bottom-0 2xl:h-90 2xl:w-auto hidden md:block"
              />
              <Image
                src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/corazon-banner-1.png"
                width={50}
                height={50}
                alt="Corazón"
                className="absolute right-10 md:right-20 top-35 2xl:right-55"
              />
              <Image
                src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/corazon-banner-2.png"
                width={50}
                height={50}
                alt="Corazón"
                className="absolute left-10 top-30 md:left-150 md:top-30 2xl:left-220"
              />
              <div className="absolute bottom-18 left-20 md:bottom-30 md:left-50 2xl:bottom-55 3xl:left-85">
                <div className="flex justify-center gap-4 pb-4">
                  <a
                    target="_blank"
                    href="https://www.instagram.com/imarayulloa/"
                  >
                    <Image
                      src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/ig-ico-transparent.png"
                      alt="Instagram"
                      width={50}
                      height={50}
                    />
                  </a>
                  <a
                    target="_blank"
                    href="https://www.facebook.com/imarayulloaoficial"
                  >
                    <Image
                      src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/fb-ico-transparent.png"
                      alt="Facebook"
                      width={50}
                      height={50}
                    />
                  </a>
                  <a
                    target="_blank"
                    href="https://www.youtube.com/@ImarayUlloa1"
                  >
                    <Image
                      src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/yt-ico-transparent.png"
                      alt="YouTube"
                      width={50}
                      height={50}
                    />
                  </a>
                  <a
                    target="_blank"
                    href="https://www.tiktok.com/@imarayulloa1"
                  >
                    <Image
                      src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/tiktok-ico-transparent.png"
                      alt="TikTok"
                      width={50}
                      height={50}
                    />
                  </a>
                </div>
                <div
                  className="bg-contain bg-center py-4 bg-no-repeat mb-6"
                  style={{
                    backgroundImage:
                      "url('https://admin.imarayulloa.com/wp-content/uploads/2026/01/bg-text.png')",
                  }}
                >
                  <span className="font-sans text-xl md:text-3xl 2xl:text-4xl block text-center text-white">
                    Vive la vida con
                  </span>
                </div>
                <Image
                  src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/logo-imaray.png"
                  alt="Logo Imaray Slider"
                  width={942}
                  height={277}
                  className="h-15 md:h-25 2xl:h-30 w-auto"
                />
                <h1 className="hidden">Imaray</h1>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className=" bg-black pt-16 pb-26 2xl:pb-32">
        <div className="max-w-5xl mx-auto flex flex-col gap-8 md:gap-0 md:flex-row justify-center items-center relative md:px-0 px-8">
          <div className="text-white space-y-4 md:max-w-2/5 font-sans">
            <h3 className="font-bold uppercase text-2xl">Soy Imaray Ulloa,</h3>
            <p className="text-justify">
              <span className="font-bold">
                una mujer auténtica, intensa, divertida y sin filtros
              </span>
              . Me encanta reírme de la vida, decir lo que pienso y transformar
              lo cotidiano en algo especial. Lo mío es el drama con humor, el
              corazón en todo lo que hago y una energía que no pasa
              desapercibida.
            </p>
            <p className="text-justify">
              A través de mis redes comparto momentos reales, locuras, emociones
              y todo lo que me hace vibrar. Si algo tengo claro, es que ser uno
              mismo siempre será el mejor papel que podemos interpretar.
            </p>
          </div>
          <div>
            <Image
              src="https://admin.imarayulloa.com/wp-content/uploads/2026/12/IMG_5007.jpg"
              alt="Imaray Ulloa"
              width={400}
              height={300}
              className="mx-auto rounded-lg md:max-h-90 object-contain 2xl:max-h-100"
            />
          </div>
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/heart-right.png"
            alt="Icono corazon derecha"
            width={150}
            height={150}
            className="absolute md:-left-10 md:top-2/3 -left-15 -bottom-20 md:bottom-auto 2xl:-left-25"
          />
          <Image
            src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/heart-left.png"
            alt="Icono corazon izquierda"
            width={150}
            height={150}
            className="absolute md:right-0 md:top-5 -top-25 -right-10 2xl:-right-20"
          />
        </div>
      </div>
      <div
        className="bg-cover bg-top-right -mt-10 2xl:-mt-16 relative font-sans"
        style={{
          backgroundImage:
            "url('https://admin.imarayulloa.com/wp-content/uploads/2026/01/fondo-yt.png')",
        }}
      >
        <div className="md:max-w-5xl 2xl:max-w-6xl mx-auto relative pt-18">
          <h3 className="text-center font-bold text-2xl md:text-3xl pt-4  2xl:pt-24 2xl:-mb-6 text-white">
            CANALES PRINCIPALES DE YOUTUBE
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-14 md:gap-32 md:h-[45vh] 2xl:h-[40vh] py-10 md:py-0">
            <div className="flex flex-col items-center ">
              <a target="_blank" href="https://www.youtube.com/@ImarayUlloa1">
                <Image
                  src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/yt.png"
                  alt="Youtube Icono"
                  width={100}
                  height={100}
                  className="h-18 object-contain"
                />
              </a>
              <div className="flex flex-col gap-2 items-center">
                <span className="font-bold text-2xl text-white">
                  Imaray Ulloa
                </span>
                <span className="bg-white text-black px-4 rounded-xl">
                  <a
                    target="_blank"
                    href="https://www.youtube.com/@ImarayUlloa1"
                  >
                    Ver canal
                  </a>
                </span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <a
                target="_blank"
                href="https://www.youtube.com/@ImarayUlloaPodcast"
              >
                <Image
                  src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/yt.png"
                  alt="Youtube Icono"
                  width={100}
                  height={100}
                  className="h-18 object-contain"
                />
              </a>
              <div className="flex flex-col gap-1 items-center">
                <span className="font-bold text-2xl text-white">
                  Imaray Ulloa
                </span>
                <span className="text-2xl text-white">Podcast</span>
                <span className="bg-white text-black px-4 rounded-xl">
                  <a
                    target="_blank"
                    href="https://www.youtube.com/@ImarayUlloaPodcast"
                  >
                    Ver canal
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
        <Image
          src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/yt-channel.png"
          alt="Youtube Channel Imaray"
          width={290}
          height={290}
          className="absolute left-0 bottom-0 hidden md:block 2xl:h-130 2xl:w-auto 2xl:left-0"
        />
        <Image
          src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/yt-podcast.png"
          alt="Youtube Podcast Imaray"
          width={290}
          height={290}
          className="absolute right-0 bottom-0 hidden md:block 2xl:h-130 2xl:w-auto 2xl:right-0"
        />
      </div>
      <section className="bg-white px-6 py-14 font-sans text-black md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-center">
            <h2 className="text-center font-bold text-2xl md:text-4xl text-dark-gray">
              Suelta hasta nuevo aviso
            </h2>
            <span className="mt-2 -rotate-4 rounded-xl bg-purple px-4 py-1 text-2xl font-light text-white md:text-3xl">
              Merch
            </span>
          </div>
          <div className="flex flex-col md:flex-row">
            {merchItems.map((item, index) => (
              <article
                key={item.name}
                className={`flex flex-1 flex-col items-center border-gray py-5 md:py-0 ${index > 0 ? "border-t md:border-t-0 md:border-l" : ""}`}
              >
                <div className="flex h-52 w-full items-center justify-center md:h-56">
                  {item.src && (
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={240}
                      height={240}
                      className="h-full w-full object-contain transition-transform duration-300 hover:scale-110 md:max-h-35"
                    />
                  )}
                </div>
                <h3 className="mt-3 text-center text-lg font-bold">
                  {item.name}
                </h3>
                <p className="text-center font-bold text-pink-600">SUELTA</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://app.amazecommerce.com/shop/imarayulloa"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-pink-600 px-4 py-1 text-lg font-bold text-white"
            >
              Compra aquí
            </a>
          </div>
        </div>
      </section>
      <section
        className="border-2  md:bg-contain bg-cover 2xl:bg-size-[100%_100%] bg-no-repeat bg-center px-6 py-12 font-sans text-white md:px-10 md:py-14"
        style={{
          backgroundImage: liveShowsBackground
            ? `url("${liveShowsBackground}")`
            : undefined,
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="relative mx-auto mb-16 w-fit text-center text-3xl font-bold md:mb-18 md:text-4xl">
            MIS SHOWS EN
            <span className="absolute md:-right-6 md:-top-20 -rotate-12 font-amides text-[5rem] right-0 -top-10 text-pink-600 md:text-[8rem] leading-0">
              vivo
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {liveShows.map((show, index) => (
              <article
                key={`${show.title}-${show.date}`}
                className={`flex flex-col items-center text-center ${index === 0 ? "transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03]" : ""}`}
              >
                <div
                  className={`relative flex w-full items-center justify-center ${index === 0 ? "h-72 max-w-72" : "h-62 max-w-62"}`}
                >
                  {show.src && (
                    <>
                      <Image
                        src={show.src}
                        alt={show.title}
                        width={320}
                        height={360}
                        className="h-full w-full object-contain"
                      />
                      {index > 0 && (
                        <Image
                          src="https://admin.imarayulloa.com/wp-content/uploads/2026/12/sold-out.png"
                          alt="Agotado"
                          width={100}
                          height={100}
                          className="absolute bottom-0 -right-6 z-10 h-20 w-20 object-contain md:h-24 md:w-24"
                        />
                      )}
                    </>
                  )}
                </div>
                <h3 className={`${index === 0 ? "mt-4" : "mt-14"} font-bold`}>
                  {show.title}
                </h3>
                <p className="font-bold text-pink-600">{show.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-white font-sans overflow-hidden relative">
        <div className="md:max-w-5xl mx-auto  ">
          <div className="md:max-w-2/5 text-black flex flex-col justify-center relative z-10 px-8 md:px-0 py-10 md:py-20 2xl:py-35">
            <h3 className="font-bold text-2xl md:text-3xl text-purple pb-4">
              ¡Prepárate para reír, llorar y gritar "¡tóxica!" en vivo!
            </h3>
            <p className="pb-4">
              No te pierdas mi show, donde la locura, el drama y el humor se
              juntan en un espectáculo único (y muy Imaray).
            </p>
            <p>
              Compra ya tus tiquetes y ven a vivir una noche que no vas a
              olvidar.
            </p>
            <p className="font-bold pb-4">¡Nos vemos en el escenario!</p>
            <p className="font-bold pb-4">Prepárate para reír - Tour 2026</p>
            <a
              href="mailto:imarobe42@gmail.com"
              className="text-white bg-purple px-4 rounded-xl text-lg py-1"
            >
              Únete a nuestra lista de espera tour 2026
            </a>
          </div>
        </div>
        <Image
          src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/evento-miami-scaled-1-scaled.webp"
          alt="Youtube Podcast Imaray"
          width={1920}
          height={1000}
          className="absolute right-0 bottom-0 md:w-[60%] md:h-[101%]  object-cover object-top hidden md:block"
        />
      </div>
      <div
        style={{
          backgroundImage:
            "url('https://admin.imarayulloa.com/wp-content/uploads/2026/01/fondo-video.webp')",
        }}
        className="bg-cover bg-center py-20 font-sans"
      >
        <div className="md:max-w-5xl mx-auto flex flex-col items-center gap-6 px-8 md:px-0">
          <span className="text-white bg-purple px-5 rounded-xl py-1 font-black text-3xl w-fit">
            Show de la tóxica
          </span>
          <p className="text-lg text-white md:max-w-lg text-center">
            Un vistazo al show que combina actitud, emoción y espectáculo en un
            solo escenario.
          </p>
          <div className="relative md:max-w-4xl 2xl:max-w-6xl pt-2  overflow-hidden">
            <Image
              src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/icono-play.png"
              alt="Icono play video"
              width={70}
              height={70}
              className={`h-10 w-10 md:h-15 md:w-15 absolute right-1/2 top-1/2 translate-x-1/2 -translate-y-1/2 ${activeVideo ? "hidden" : "block"} cursor-pointer`}
            />
            <video
              src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/VIDEO-WEB.mp4"
              controls
              className="cursor-pointer h-80 md:h-auto object-cover rounded-2xl md:rounded-4xl"
              onClick={() => setActiveVideo(!activeVideo)}
            ></video>
          </div>
        </div>
      </div>
      <div
        className="bg-center bg-cover relative overflow-hidden md:py-14"
        style={{
          backgroundImage:
            "url('https://admin.imarayulloa.com/wp-content/uploads/2026/01/fondo-contacto-imaray.png')",
        }}
      >
        <Image
          src="https://admin.imarayulloa.com/wp-content/uploads/2026/01/imaray-contacto.png"
          alt="Contacto Imaray Ulloa"
          width={450}
          height={450}
          className="absolute right-20 bottom-0 md:h-[90%] object-contain hidden md:block"
        />
        <div className="md:max-w-5xl mx-auto flex flex-col h-full justify-center px-8 md:px-0">
          <h4 className="font-sans font-black uppercase text-white text-4xl text-center md:text-left md:text-6xl py-6 md:py-0">
            Contacto
          </h4>
          <ContactForm />
        </div>
      </div>
      <Footer />
    </main>
  );
}
