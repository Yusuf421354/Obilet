export default function FlightTextContent() {
  const content = [
    {
      title: "Uçak Bileti Fiyatları",
      text: "Uçak bileti fiyatları seyahat tarihi, destinasyon ve havayolu şirketine göre değişiklik gösterebilir. En uygun uçak biletlerini bulmak için seyahatinizi önceden planlamanız ve farklı havayollarını karşılaştırmanız tavsiye edilir.",
    },
    {
      title: "En Çok Uçak Yolculuğu Yapılan Şehirler",
      text: "İstanbul, Ankara, İzmir, Antalya ve Trabzon gibi şehirler hem yurt içi hem yurt dışı uçuşlarda en çok tercih edilen şehirler arasındadır.",
    },
    {
      title: "Popüler Yurt Dışı Uçak Biletleri",
      text: "Almanya, Hollanda, Fransa, Suudi Arabistan ve İngiltere gibi ülkelere yapılan uçuşlar yoğun ilgi görüyor. Özellikle gurbetçilerin tercih ettiği bu destinasyonlar için sezonluk kampanyalarla uçak bileti alabilirsiniz.",
    },
    {
      title: "Ucuz Uçak Bileti Seçenekleri",
      text: "Düşük bütçeli seyahatler için Pegasus, AnadoluJet gibi havayolları uygun fiyatlı bilet seçenekleri sunmaktadır. Alternatif saat ve günlerde seyahat ederek ekstra indirimlerden yararlanabilirsiniz.",
    },
    {
      title: "Akıllı Seyahat Çözümleriyle Bütçenizi Koruyun",
      text: "Mobil uygulamalar ve kampanya bildirimlerini takip ederek bilet fiyatlarında indirimlerden ilk siz haberdar olun. Ayrıca erken rezervasyon fırsatlarını değerlendirerek bütçenizi koruyabilirsiniz.",
    },
  ];

  return (
    <section className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-4">
        {content.map((item, index) => (
          <div key={index} className="mb-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-1">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
