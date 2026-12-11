import Link from "next/link";
import { ChevronRight, MessageCircle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import DynamicIcon from "@/components/ui/DynamicIcon";
import { WHATSAPP_INSCRIPTION_TEAM_URL } from "@/lib/whatsapp";
import { getAndarLiveData } from "@/lib/andar-live";

export const revalidate = 60;

export const metadata = {
  title: "Nuestros Programas",
  description: "Conocé todos los programas deportivos y sociales de Fútbol Inclusivo y Andar FC.",
};

export default async function ProgramasPage() {
  const liveData = await getAndarLiveData({ revalidate: 60 });
  const totals = liveData?.totals || null;
  const seasonYear = liveData?.seasonYear || new Date().getFullYear();

  const heroLabel = "QUÉ HACEMOS";
  const heroTitle = "Nuestros Programas";
  const heroDescription = "Desarrollamos una metodología integral de intervención social y deportiva.";

  const programs = [
    {
      title: "Escuela de Fútbol Inclusivo (EFI)",
      description: "Proyecto formativo para niños, niñas y jóvenes de 5 a 17 años bajo la metodología Fútbol 3 Tiempos.",
      href: "/programas/escuela",
      icon: "GraduationCap",
      color: "var(--color-primary-light)",
      stat_1_label: "EDADES",
      stat_1_value: "5 a 17 años",
      stat_2_label: "METODOLOGÍA",
      stat_2_value: "Fútbol 3 Tiempos",
    },
    {
      title: "Liga de Fútbol Inclusiva BA",
      description: "El torneo más importante de la Provincia de Buenos Aires con sistema de testeo equitativo.",
      href: "/programas/liga-ba",
      icon: "Trophy",
      color: "#E67E22",
      stat_1_label: `EQUIPOS (${seasonYear})`,
      stat_1_value: totals?.lfiTeams ? `${totals.lfiTeams} equipos` : "70+ equipos",
      stat_2_label: "ZONAS EN VIVO",
      stat_2_value: totals?.lfiTournaments ? `${totals.lfiTournaments} zonas` : "12+ zonas",
    },
    {
      title: "Superliga Inclusiva AFA Somos Todos",
      description: "Máxima categoría organizada junto a AFA y SAT en el Predio Lionel Andrés Messi de Ezeiza.",
      href: "/torneos",
      icon: "Trophy",
      color: "#75AADB",
      stat_1_label: `CLUBES (${seasonYear})`,
      stat_1_value: totals?.afaTeams ? `${totals.afaTeams} clubes AFA` : "30+ clubes",
      stat_2_label: "DIVISIONES",
      stat_2_value: totals?.afaTournaments ? `${totals.afaTournaments} divisiones` : "5 divisiones",
    },
  ];

  const ctaTitle = "¿QUERÉS INSCRIBIR A TU INSTITUCIÓN?";

  return (
    <div style={{ background: "#000B1A", color: "#fff", minHeight: "100vh" }}>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(to bottom, #001A3D, #000B1A)",
          padding: "180px 0 60px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              background: "rgba(0,141,77,0.1)",
              color: "#36b37e",
              padding: "8px 16px",
              borderRadius: "4px",
              marginBottom: "24px",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            {heroLabel}
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 900, marginBottom: "24px", letterSpacing: "-1.5px" }}>
            {heroTitle}
          </h1>
          <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.6)", maxWidth: "800px", margin: "0 auto", lineHeight: 1.6 }}>
            {heroDescription}
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section" style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "36px" }}>
            {programs.map((prog, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
                    borderRadius: "24px",
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    transition: "all 0.4s ease",
                    position: "relative",
                  }}
                  className="group hover:bg-white/5"
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "4px",
                      background: prog.color || "#36b37e",
                    }}
                  />

                  <div style={{ padding: "36px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "16px",
                          background: `${prog.color || "#36b37e"}15`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: prog.color || "#36b37e",
                        }}
                      >
                        <DynamicIcon name={prog.icon || "BookOpen"} size={32} />
                      </div>
                    </div>

                    <h2 style={{ fontSize: "1.7rem", fontWeight: 900, color: "#fff", marginBottom: "16px", lineHeight: 1.2 }}>
                      {prog.title}
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7, flexGrow: 1, marginBottom: "28px" }}>
                      {prog.description}
                    </p>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "28px" }}>
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                        <p className="text-[10px] text-white/50 uppercase font-black">{prog.stat_1_label}</p>
                        <p className="text-sm font-bold text-white">{prog.stat_1_value}</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                        <p className="text-[10px] text-white/50 uppercase font-black">{prog.stat_2_label}</p>
                        <p className="text-sm font-bold text-white">{prog.stat_2_value}</p>
                      </div>
                    </div>

                    <Link
                      href={prog.href || "#"}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        padding: "16px 32px",
                        borderRadius: "12px",
                        background: prog.color || "#36b37e",
                        color: "#fff",
                        fontWeight: 800,
                        textDecoration: "none",
                        fontSize: "0.95rem",
                        transition: "all 0.3s",
                        textTransform: "uppercase",
                      }}
                    >
                      CONOCER MÁS <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section" style={{ padding: "100px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div style={{ background: "rgba(0,141,77,0.05)", padding: "60px", borderRadius: "24px", border: "1px solid rgba(0,141,77,0.1)" }}>
            <h2 style={{ fontSize: "2.2rem", fontWeight: 900, marginBottom: "20px", letterSpacing: "-1.5px" }}>{ctaTitle}</h2>
            <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: "600px", margin: "0 auto 40px", fontSize: "1.1rem" }}>
              Registrá a tu equipo en la Liga BA o la Liga Nacional directamente a través de nuestro canal oficial de WhatsApp.
            </p>
            <a
              href={WHATSAPP_INSCRIPTION_TEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg inline-flex items-center justify-center gap-2"
              style={{
                background: "#25D366",
                color: "#fff",
                fontWeight: 800,
                padding: "18px 40px",
              }}
            >
              <MessageCircle size={22} />
              <span>INSCRIBIR EQUIPO VÍA WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
