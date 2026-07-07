import logo from "../assets/logo.png"; // Sua imagem de fundo com a mulher
import anel from "../assets/anel.png";
import pulseira from "../assets/pulseira.png";
import colar from "../assets/colar.png";
import brinco from "../assets/brincos.png";
import ZAP from "../components/Zap";
import Footer from "../components/Footer";
// Sua imagem de fundo com a mulher
export default function HeroBanner() {
  const imagesSource = [
    { src: anel, alt: "Anel" },
    { src: pulseira, alt: "Pulseira" },
    { src: colar, alt: "Colar" },
    { src: brinco, alt: "Brinco" },
  ];

  const informacoes = [
    { titulo: "FRETE GRÁTIS", descricao: "Em compras acima de R$ 200" },
    { titulo: "ATÉ 10X SEM JUROS", descricao: "Nos cartões de crédito" },
    { titulo: "GARANTIA VITALÍCIA", descricao: "Joias com certificado" },
    { titulo: "EMBALAGEM PREMIUM", descricao: "Ideal para presentear" },
  ];

  return (
    <div>
  <ZAP />

  <div
    className="relative w-full h-screen bg-center bg-cover bg-no-repeat"
    style={{ backgroundImage: `url(${logo})` }}
  >
    <div className="absolute inset-0 bg-black/20"></div>

    <div className="relative h-full flex items-center justify-end px-12 md:px-24 lg:px-32">
      <div
        className="max-w-lg space-y-5 text-left text-white"
        data-aos="fade-left"
        data-aos-duration="1200"
      >
        <h1
          className="text-4xl md:text-5xl font-light font-serif tracking-wide leading-tight"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Coleção Exclusiva:
        </h1>

        <h2
          className="text-3xl md:text-4xl font-normal font-serif text-[#b39263] tracking-wide"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          Brilhe em cada momento
        </h2>

        <p
          className="text-gray-300 text-sm md:text-base font-light max-w-sm leading-relaxed tracking-wide"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          Joias que eternizam histórias e celebram o que há de mais precioso.
        </p>

        <div className="pt-2">
          <button
            data-aos="zoom-in"
            data-aos-delay="800"
            className="bg-[#b39263] text-white text-xs md:text-sm uppercase tracking-widest font-medium px-8 py-3.5 shadow-md hover:bg-[#a18155] transition-all duration-300"
          >
            Descubra Agora
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* Destaque */}
  <div className="flex justify-center items-center flex-wrap bg-[#fcf9f6] py-10">
    {imagesSource.map((item, index) => (
      <div
        key={index}
        data-aos="fade-up"
        data-aos-delay={index * 150}
        className={`flex flex-col items-center justify-center px-8 py-4 min-w-[160px] md:min-w-[200px]
        ${index !== imagesSource.length - 1 ? "border-r border-gray-200" : ""}`}
      >
        <div className="h-[120px] w-[120px] flex items-center justify-center mb-4">
          <img
            className="max-h-full max-w-full object-contain transition-transform duration-300 hover:scale-105"
            src={item.src}
            alt={item.alt}
          />
        </div>

        <div className="text-center space-y-1">
          <p className="text-[16px] text-gray-700 font-light underline underline-offset-4 cursor-pointer hover:text-gray-600 transition-colors">
            Ver coleção
          </p>
        </div>
      </div>
    ))}

    <div className="w-full">
      <h3
        className="mt-10 text-[30px] font-bold text-center mb-6"
        data-aos="fade-up"
      >
        Destaque
      </h3>

      <div
        className="bg-[#002f1f] text-white py-10 px-6 border-t border-[#b39263]/10"
        data-aos="fade-up"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
          {informacoes.map((infor, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="space-y-1.5 px-4"
            >
              <h4 className="text-xs font-serif font-bold tracking-widest text-[#b39263] uppercase">
                {infor.titulo}
              </h4>

              <p className="text-gray-300 text-xs font-light leading-relaxed">
                {infor.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>

  <Footer />
</div>
  );
}
