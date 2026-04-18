export default function KvkkPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="mx-auto max-w-4xl px-6 py-16 md:px-8 md:py-24">
        <div className="mb-10">
          <a
            href="/"
            className="text-sm tracking-wide text-neutral-500 transition hover:text-black"
          >
            ← Ana sayfaya dön
          </a>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Kişisel Verilerin Korunması Kanunu Kapsamında Aydınlatma Metni
          </h1>

          <p className="mt-6 text-base leading-7 text-neutral-600 md:text-lg">
            Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu
            ("KVKK") madde 10 uyarınca hazırlanmıştır.
          </p>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <p className="text-sm leading-7 text-neutral-700">
              <strong>Veri Sorumlusu:</strong> Konfeks Tekstil
            </p>
            <p className="mt-2 text-sm leading-7 text-neutral-700">
              <strong>İletişim:</strong>{" "}
              <a
                href="mailto:info@konfeks.net"
                className="underline underline-offset-4"
              >
                info@konfeks.net
              </a>
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <section>
              <h2 className="text-xl font-semibold">1. Hangi veriler işleniyor?</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                Web sitemizin iletişim formu aracılığıyla adınız, e-posta adresiniz ve iletişim mesajınız toplanmaktadır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">2. Neden işleniyor?</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                Yalnızca gönderdiğiniz iş sorusuna veya teklife yanıt vermek amacıyla işlenmektedir.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">3. Hukuki dayanak</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                KVKK madde 5/2(f) - veri sorumlusunun meşru menfaatleri; ve/veya madde 5/2(c) - sözleşmenin kurulmasına yönelik işlemler.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">4. Kimlerle paylaşılıyor?</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                Verileriniz üçüncü taraflarla satılmaz veya pazarlama amacıyla paylaşılmaz. Yalnızca iletişim altyapısı sağlayıcımız (e-posta hizmeti) teknik zorunluluk kapsamında erişebilir.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">5. Ne kadar süre saklanıyor?</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                İletişim verileri, iş ilişkisinin sona ermesinden itibaren en fazla 2 yıl saklanmaktadır.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold">6. Haklarınız (KVKK Madde 11)</h2>
              <p className="mt-3 leading-7 text-neutral-700">
                Veri sahibi olarak; verilerinize erişme, düzeltme, silme, işlemenin kısıtlanması ve itiraz etme haklarına sahipsiniz. Bu haklarınızı kullanmak için{" "}
                <a
                  href="mailto:info@konfeks.net"
                  className="underline underline-offset-4"
                >
                  info@konfeks.net
                </a>{" "}
                adresine yazabilirsiniz.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}