"use client";

export default function FlightBlogPosts() {
  const posts = [
    {
      image: "/el-bagaji.jpg",
      title: "Uçakta El Bagajı Kuralları: Ne Kadar, Ne Taşınabilir?",
      desc: "Yurtiçi ve yurtdışı uçuşlarda el bagajı kısıtlamaları, boyut ve içerik kuralları burada.",
    },
    {
      image: "/havaalani-ipuclari.jpg",
      title: "Havaalanında Zaman Kazandıran 7 İpucu",
      desc: "Check-in, güvenlik ve boarding işlemlerini hızlıca geçmenin yolları...",
    },
    {
      image: "/ucus-korkusu.jpg",
      title: "Uçuş Korkusu Olanlara Tavsiyeler",
      desc: "Rahat bir uçuş deneyimi için nefes egzersizlerinden doğru koltuk seçimine kadar öneriler.",
    },
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-6 text-center">Uçak Bileti Rehberi</h2>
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
