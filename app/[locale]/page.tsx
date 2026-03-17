import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { useTranslations } from "next-intl";

export default function Home() {

  const t = useTranslations("home")

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <Navbar />
      <Hero />
      <main className="flex min-h-screen w-full max-w-3xl items-center mx-auto flex-col p-16 sm:items-start">
        <h1 className="font-bold text-3xl mx-auto">{t("title")}</h1>
        <h2 className="font-bold text-3xl mx-auto">{t("description")}</h2>
      </main>
    </div>
  );
}
