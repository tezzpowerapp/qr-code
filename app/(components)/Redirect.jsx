"use client"; // İstemci bileşeni olduğunu belirtmek zorunlu

// Kancalar "next/navigation" üzerinden import edilir
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function RedirectPage() {
  const router = useRouter();
  // URL parametrelerini almak için useSearchParams kullanılır
  const searchParams = useSearchParams();
  const code = searchParams.get("code"); // 'code' parametresini alıyoruz

  useEffect(() => {
    // router.isReady kontrolüne gerek yok. 'code' var mı diye bakmak yeterli.
    if (!code) {
      return; // URL'de code parametresi yoksa veya boşsa, işlemi durdur.
    }

    // Not: fetch'teki URL'i template literal (``) içine aldım, sizin kodunuzda eksikti.
    fetch(`https://testapi.developing.az/api/qr-links/${code}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.target_url) {
          // Dış bir URL'ye yönlendirme için en güvenli yol budur
          window.location.href = data.target_url;
        } else {
          // Veri gelmezse veya target_url yoksa 404'e yönlendir
          router.push("/404");
        }
      })
      .catch(() => router.push("/404"));

    // Bağımlılıklar güncellendi. Artık sadece 'code' ve 'router'a bağlı.
  }, [code, router]);

  return (
    <p style={{ textAlign: "center", marginTop: "50px" }}>Yönləndirilir...</p>
  );
}
