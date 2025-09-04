"use client";

export default function FerryBlogPosts() {
  const posts = [
    {
      title: "Schengen Vizesinde Yeni Dönem: Çok Girişli Vize İmkanı Başladı",
      description:
        "Çok girişli Schengen vizesi ile ne yaparız? Çok girişli Schengen vizesi kimlere verilir? İşte detaylar...",
      image: "/ferry/blog1.jpg",
    },
    {
      title:
        "Tisan Adası Gezilecek Yerler: Cennet Koylar, Antik Kalıntılar ve Daha Fazlası",
      description:
        "Tisan’ın en meşhuru Tisan Adası, el değmemiş doğası, turkuaz koyları ve tarihi kalıntılarıyla...",
      image: "/ferry/blog2.jpg",
    },
    {
      title:
        "Kredi Kartı Puanlarınızı obilet’te Değerlendirin: Adım Adım Rehber",
      description:
        "Kredi kartınızın puanlarını harcamadan kazandığınız bilet avantajları hakkında seyahat etmek ister misiniz...",
      image: "/ferry/blog3.jpg",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-6 text-center">Son Yazılar</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h3 className="font-semibold text-sm mb-2">{post.title}</h3>
            <p className="text-xs text-gray-600">{post.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
