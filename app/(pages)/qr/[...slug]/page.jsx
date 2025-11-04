import { redirect, notFound } from "next/navigation";
import NotFound from "../../not-found";

export default async function page({ params }) {
  let data;
  let url = params?.slug?.[0];
  try {
    const res = await fetch(
      `https://api.tezz.az/api/qr-links/${url}`,
      {
        cache: "no-store",
      }
    );

    // Beklenen bir durum: API 404 dönebilir. Bunu hata olarak loglamaya gerek yok.
    if (!res.ok) {
      NotFound();
    }

    // Beklenmedik bir durum: API'den gelen veri JSON formatında değilse.
    data = await res.json();
  } catch (error) {
    // Bu blok artık sadece network hatası veya JSON parse hatası gibi gerçek hataları yakalar.
    console.error("Beklenmedik bir hata oluştu:", error);
    NotFound();
  }

  if (data?.target_url) {
    redirect(data.target_url);
  } else {
    // API'den veri geldi ama içinde target_url yoksa bu da bir "bulunamadı" durumudur.
    notFound();
  }
}
