const CarRentalTips = () => {
  return (
    <section className="bg-white py-10 px-4 md:px-8 max-w-6xl mx-auto">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
        obilet Güvencesiyle Araç Kiralarken Dikkat Etmen Gereken Unsurlar
      </h2>
      <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
        Araç kiralarken dikkat edilebilecek bazı önemli noktalar bulunuyor. Doğru aracı nasıl kiralayacağınızı, sürüş deneyiminizi nasıl daha keyifli hale getirebileceğinizi de birkaç öneri ile özetleyeceğiz:
      </p>
      <ul className="list-disc pl-5 text-gray-700 space-y-2">
        <li>Araç kiralama yaparken önceliklerinizi belirlemeniz önemli.</li>
        <li>Erken rezervasyon fırsatlarını seyahat edeceğiniz döneme göre kontrol etmek de oldukça etkili.</li>
        <li>Kira sözleşmesini dikkatlice okumalı ve haklarınızı öğrenmelisiniz.</li>
        <li>Kredi kartı, yaş sınırı, ehliyet yılı gibi koşullar araç kiralama firmalarına göre değişebilir.</li>
        <li>Aracın teslim alınacağı ve bırakılacağı noktaların netleştiğinden emin olun.</li>
        <li>Aracın yakıt durumu, varsa hasarları mutlaka kontrol edilmelidir.</li>
      </ul>
    </section>
  );
};

export default CarRentalTips;
