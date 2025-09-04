"use client";

export default function BlogPosts() {
  const posts = [
    {
      image: "/vize-haberi.jpg",
      title: "Schengen Vizesinde Yeni Dönem: Çok Girişli Vize İmkanı Başladı",
      desc: "Çok girişli Schengen vizesi ne işe yarar? Kimler alabilir? Yeni döneme dair tüm detaylar...",
    },
    {
      image: "/tisan-adasi.jpg",
      title: "Tisan Adası Gezilecek Yerler: Cennet Koylar, Antik Kalıntılar ve Daha Fazlası",
      desc: "Tisan’ı neden meşhur? Tisan Adası, el değmemiş doğası, koyları ve tarihi kalıntılarıyla...",
    },
    {
      image: "/kredi-puan.jpg",
      title: "Kredi Kartı Puanlarınızı Obilet’te Değerlendirin: Adım Adım Rehber",
      desc: "Kredi kartınızda biriken puanlarla seyahat edin! Obilet puan rehberi ile kazancınızı artırın.",
    },
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-6 text-center">Son Yazılar</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img src={post.image} alt={post.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="text-md font-bold mb-2">{post.title}</h3>
                <p className="text-sm text-gray-600">{post.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
