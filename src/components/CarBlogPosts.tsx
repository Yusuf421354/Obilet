"use client";

import Image from "next/image";

const blogPosts = [
  {
    title: "Adım Adım İnternetten Araç Kiralama Nasıl Yapılır?",
    image: "/images/car-blog-1.jpg",
  },
  {
    title: "En İyi Elektrikli Araçlar",
    image: "/images/car-blog-2.jpg",
  },
  {
    title: "Manisa Nerede, Manisa’ya Nasıl Gidilir?",
    image: "/images/car-blog-3.jpg",
  },
  {
    title: "Sevgiliyle Seyahat Önerileri",
    image: "/images/car-blog-4.jpg",
  },
  {
    title: "Kahramanmaraş Nerede, Kahramanmaraş’a Nasıl Gidilir?",
    image: "/images/car-blog-5.jpg",
  },
];

const CarBlogPosts = () => {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">Son Yazılar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {blogPosts.map((post, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden shadow hover:shadow-md transition duration-300 bg-white"
            >
              <div className="relative w-full h-40">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-800">
                  {post.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarBlogPosts;
