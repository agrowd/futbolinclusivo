import Link from "next/link";
import { Trophy, ChevronRight, MessageCircle, Radio } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Image from "next/image";
import { WHATSAPP_INSCRIPTION_TEAM_URL } from "@/lib/whatsapp";
import { getAndarLiveData, formatSyncTimeAr, MYGOL_TOURNAMENTS_URL } from "@/lib/andar-live";

export const revalidate = 60;

export const metadata = {
  title: "Ligas y Competencias Oficiales",
  description: "Conocé todas las ligas y torneos de Fútbol Inclusivo: Liga BA, Super Liga AFA y Liga Nacional.",
};

export default async function LigasPage() {
  const liveData = await getAndarLiveData({ revalidate: 60 });
  const totals = liveData?.totals || null;
  const seasonYear = liveData?.seasonYear || new Date().getFullYear();
  const syncedLabel = formatSyncTimeAr(liveData?.syncedAt);
  const afaChampions = (liveData?.afaChampions || []).filter((c) => c.champion);

  const programs = [
    {
      title: "Liga de Fútbol Inclusiva BA",
      description:
        "El torneo más importante de la Provincia de Buenos Aires con sistema de testeo de habilidades equitativo. Categorías masculinas, femeninas y mixtas organizadas por niveles de juego. Desde 1998, en la ciudad de Moreno, trabajamos valores y equiparamos oportunidades construyendo una sociedad más inclusiva a través del deporte.",
      href: "/torneos",
      externalHref: MYGOL_TOURNAMENTS_URL,
      icon: Trophy,
      color: "#E67E22",
      image: "/ligas/liga-ba.jpg",
      stats: {
        equipos: totals?.lfiTeams ? `${totals.lfiTeams} equipos (${seasonYear})` : "100+ equipos",
        zonas: totals?.lfiTournaments ? `${totals.lfiTournaments} zonas activas` : "12+ zonas",
        partidos: totals?.lfiMatches ? `${totals.lfiMatches} partidos` : "Temporada regular",
        goles: totals?.lfiGoals ? `${totals.lfiGoals.toLocaleString("es-AR")} goles` : "Actas oficiales",
        caracteristicas: ["Testeo equitativo", "Finales en AFA", "Sistema integrado", "Desde 1998"],
      },
      highlights: [
        totals?.lfiTournaments
          ? `${totals.lfiTournaments} torneos en vivo en ${seasonYear} (${totals.lfiTeams} equipos)`
          : "Finales en instalaciones de AFA",
        "Sistema de testeo único de habilidades",
        "Categorías masculina, femenina e inclusiva",
      ],
    },
    {
      title: "Super Liga AFA",
      description:
        "La máxima categoría de competición de fútbol inclusivo en Argentina. Organizada en alianza de cooperación con la Asociación del Fútbol Argentino (AFA) y el Sindicato Argentino de Televisión (SAT). Reúne a los planteles de los clubes más destacados del país en el Predio Lionel Andrés Messi en Ezeiza.",
      href: "/torneos",
      externalHref: MYGOL_TOURNAMENTS_URL,
      icon: Trophy,
      color: "#6B1026",
      isAfa: true,
      image: "/ligas/superliga-afa.jpg",
      stats: {
        divisiones: totals?.afaTournaments ? `${totals.afaTournaments} divisiones` : "5 divisiones",
        clubes: totals?.afaTeams ? `${totals.afaTeams} clubes AFA` : "Clubes AFA",
        partidos: totals?.afaMatches ? `${totals.afaMatches} partidos` : "Temporada oficial",
        goles: totals?.afaGoals ? `${totals.afaGoals.toLocaleString("es-AR")} goles` : "Predio AFA Ezeiza",
        caracteristicas: ["Predio AFA Ezeiza", "Competencia Élite", "Alianza AFA/SAT", `Temporada ${seasonYear}`],
      },
      highlights:
        afaChampions.length > 0
          ? afaChampions.slice(0, 3).map((c) => `Campeón ${c.shortName}: ${c.champion}`)
          : [
              "Predio Lionel Andrés Messi",
              "Organización conjunta AFA y SAT",
              "Categoría competitiva de élite",
            ],
    },
    {
      title: "Liga Nacional",
      description:
        "Réplica del modelo en diferentes provincias de Argentina, conformando una red federal única. La Liga de Fútbol Inclusiva ha extendido sus fronteras y se replica en distintos puntos del país gracias al trabajo en conjunto con organizaciones y entidades que promueven el desarrollo del fútbol como herramienta de inclusión social.",
      href: "/programas/liga-nacional",
      icon: Trophy,
      color: "#2980B9",
      image: "/ligas/liga-nacional.jpg",
      stats: {
        provincias: "6 sedes activas",
        crecimiento: "En expansión",
        modelo: "Réplica federal",
        red: "Todo el país",
        caracteristicas: ["Red federal", "Modelo replicable", "Impacto nacional", "Organizaciones locales"],
      },
      highlights: [
        "Liga Tucumana - Fundación Valores Especiales",
        "Liga Mendocina - Municipalidad San Rafael",
        "Liga del Alto Valle - Escuela Cipolletti",
      ],
    },
  ];

  const statLabels = {
    equipos: "EQUIPOS",
    zonas: "ZONAS",
    partidos: "PARTIDOS",
    goles: "GOLES",
    divisiones: "DIVISIONES",
    clubes: "CLUBES",
    provincias: "SEDES",
    crecimiento: "CRECIMIENTO",
    modelo: "MODELO",
    red: "COBERTURA",
  };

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
              alignItems: "center",
              gap: "8px",
              background: "rgba(0,141,77,0.1)",
              color: "var(--color-primary-light)",
              padding: "8px 16px",
              borderRadius: "999px",
              marginBottom: "24px",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            <Radio size={14} className="animate-pulse" />
            <span>
              COMPETENCIAS {seasonYear} {syncedLabel ? `• EN VIVO (${syncedLabel} HS)` : ""}
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 900,
              marginBottom: "24px",
              letterSpacing: "-1.5px",
            }}
          >
            Nuestras Ligas
          </h1>
          <p
            style={{
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.65)",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Desarrollamos torneos sistemáticos que promueven la inclusión y el desarrollo a través de la competencia
            equitativa y el intercambio global.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section" style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "40px" }}>
            {programs.map((prog, index) => {
              const Icon = prog.icon;
              const cardBg = prog.isAfa
                ? "linear-gradient(135deg, rgba(107, 16, 38, 0.18) 0%, rgba(43, 5, 13, 0.18) 100%)"
                : "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)";
              const cardBorder = prog.isAfa
                ? "2px solid rgba(117, 170, 219, 0.4)"
                : "1px solid rgba(255,255,255,0.10)";
              const cardShadow = prog.isAfa ? "0 0 50px rgba(117, 170, 219, 0.2)" : "none";
              const statEntries = Object.entries(prog.stats).filter(([k]) => k !== "caracteristicas");

              return (
                <FadeIn key={index} delay={index * 0.1}>
                  <div
                    style={{
                      background: cardBg,
                      borderRadius: "28px",
                      overflow: "hidden",
                      border: cardBorder,
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      boxShadow: cardShadow,
                    }}
                    className={
                      prog.isAfa
                        ? "group hover:bg-gradient-to-br hover:from-[#6B1026]/30 hover:to-[#2B050D]/30 hover:border-[#75AADB]/60 hover:-translate-y-4 hover:shadow-[0_25px_70px_rgba(117,170,219,0.35)]"
                        : "group hover:bg-white/8 hover:border-white/20 hover:-translate-y-4 hover:shadow-[0_25px_70px_rgba(0,0,0,0.4)]"
                    }
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "5px",
                        background: `linear-gradient(90deg, ${prog.color}, ${prog.color}88, ${prog.color})`,
                      }}
                    />

                    {/* Icon Section */}
                    <div
                      style={{
                        background: `linear-gradient(135deg, ${prog.color}20 0%, transparent 100%)`,
                        padding: "50px 32px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: prog.color,
                        borderBottom: `1px solid ${prog.color}25`,
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          opacity: 0.15,
                          backgroundImage: `radial-gradient(circle at 25% 25%, ${prog.color} 10%, transparent 10%), radial-gradient(circle at 75% 75%, ${prog.color} 10%, transparent 10%), radial-gradient(circle at 50% 10%, ${prog.color} 6%, transparent 6%)`,
                          backgroundSize: "40px 40px",
                        }}
                      />
                      {prog.isAfa ? (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            position: "relative",
                            zIndex: 1,
                          }}
                          className="group-hover:scale-110 transition-transform duration-400"
                        >
                          <div
                            style={{
                              width: "75px",
                              height: "75px",
                              borderRadius: "50%",
                              background: "rgba(255,255,255,0.08)",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              border: "2px solid rgba(255,255,255,0.2)",
                              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                            }}
                          >
                            <Image src="/logo-afa.png" alt="AFA" width={56} height={56} style={{ objectFit: "contain" }} />
                          </div>
                          <div
                            style={{
                              width: "75px",
                              height: "75px",
                              borderRadius: "50%",
                              background: "rgba(255,255,255,0.08)",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              border: "2px solid rgba(255,255,255,0.2)",
                              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                            }}
                          >
                            <Image src="/satlogo.png" alt="SAT" width={56} height={56} style={{ objectFit: "contain" }} />
                          </div>
                        </div>
                      ) : (
                        <div
                          style={{
                            width: "110px",
                            height: "110px",
                            borderRadius: "24px",
                            background: `linear-gradient(135deg, ${prog.color}25, ${prog.color}15)`,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            border: `3px solid ${prog.color}40`,
                            position: "relative",
                            zIndex: 1,
                            boxShadow: `0 10px 30px ${prog.color}30`,
                          }}
                          className="group-hover:scale-110 transition-transform duration-400"
                        >
                          <Icon size={54} strokeWidth={1.5} />
                        </div>
                      )}
                    </div>

                    {/* Content Section */}
                    <div style={{ padding: "36px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "200px",
                          borderRadius: "16px",
                          overflow: "hidden",
                          marginBottom: "28px",
                          border: `1px solid ${prog.color}30`,
                        }}
                      >
                        <Image
                          src={prog.image}
                          alt={prog.title}
                          fill
                          style={{ objectFit: "cover", opacity: 0.9 }}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background: `linear-gradient(to bottom, transparent 0%, ${prog.color}20 100%)`,
                          }}
                        />
                      </div>

                      <h2 style={{ fontSize: "1.9rem", fontWeight: 900, color: "#fff", marginBottom: "18px", lineHeight: 1.2 }}>
                        {prog.title}
                      </h2>
                      <p style={{ color: "rgba(255,255,255,0.68)", lineHeight: 1.75, flexGrow: 1, marginBottom: "30px", fontSize: "1rem" }}>
                        {prog.description}
                      </p>

                      {/* Live Stats */}
                      <div style={{ marginBottom: "30px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginBottom: "22px" }}>
                          {statEntries.slice(0, 4).map(([key, value]) => (
                            <div
                              key={key}
                              style={{
                                background: "rgba(255,255,255,0.04)",
                                padding: "14px",
                                borderRadius: "16px",
                                border: "1px solid rgba(255,255,255,0.08)",
                              }}
                            >
                              <div
                                style={{
                                  fontSize: "0.75rem",
                                  color: "rgba(255,255,255,0.5)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.8px",
                                  marginBottom: "4px",
                                  fontWeight: 700,
                                }}
                              >
                                {statLabels[key] || key.toUpperCase()}
                              </div>
                              <div style={{ fontSize: "1.05rem", fontWeight: 800, color: prog.isAfa ? "#75AADB" : prog.color }}>
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Features */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
                          {prog.stats.caracteristicas.map((feature, idx) => (
                            <span
                              key={idx}
                              style={{
                                background: `${prog.color}20`,
                                color: prog.isAfa ? "#75AADB" : prog.color,
                                padding: "6px 14px",
                                borderRadius: "25px",
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                border: `1px solid ${prog.color}40`,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                              }}
                            >
                              {feature}
                            </span>
                          ))}
                        </div>

                        {/* Highlights */}
                        {prog.highlights && (
                          <div
                            style={{
                              background: "rgba(255,255,255,0.02)",
                              padding: "18px",
                              borderRadius: "16px",
                              border: "1px solid rgba(255,255,255,0.05)",
                            }}
                          >
                            <div
                              style={{
                                fontSize: "0.8rem",
                                color: "rgba(255,255,255,0.45)",
                                textTransform: "uppercase",
                                letterSpacing: "0.8px",
                                marginBottom: "10px",
                                fontWeight: 700,
                              }}
                            >
                              DESTACADOS {seasonYear}
                            </div>
                            <div style={{ display: "grid", gap: "8px" }}>
                              {prog.highlights.slice(0, 3).map((highlight, idx) => (
                                <div
                                  key={idx}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    color: "rgba(255,255,255,0.78)",
                                    fontSize: "0.88rem",
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "6px",
                                      height: "6px",
                                      borderRadius: "50%",
                                      background: prog.isAfa ? "#75AADB" : prog.color,
                                      flexShrink: 0,
                                    }}
                                  />
                                  {highlight}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <Link
                        href={prog.href}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "12px",
                          padding: "16px 32px",
                          borderRadius: "16px",
                          background: `linear-gradient(135deg, ${prog.color}, ${prog.color}CC)`,
                          color: "#fff",
                          fontWeight: 800,
                          textDecoration: "none",
                          fontSize: "0.95rem",
                          transition: "all 0.3s",
                          textTransform: "uppercase",
                          letterSpacing: "0.8px",
                          border: `2px solid ${prog.color}50`,
                          boxShadow: `0 8px 25px ${prog.color}40`,
                        }}
                        className="hover:shadow-xl hover:-translate-y-1"
                      >
                        {prog.externalHref ? "VER TABLAS Y RESULTADOS EN VIVO" : "CONOCER MÁS"} <ChevronRight size={20} />
                      </Link>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section" style={{ padding: "100px 0", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div
            style={{
              background: "rgba(0,141,77,0.05)",
              padding: "60px",
              borderRadius: "24px",
              border: "1px solid rgba(0,141,77,0.1)",
            }}
          >
            <h2 style={{ fontSize: "2.2rem", fontWeight: 900, marginBottom: "20px", letterSpacing: "-1px" }}>
              ¿QUERÉS INSCRIBIR A TU INSTITUCIÓN?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: "600px", margin: "0 auto 40px", fontSize: "1.1rem" }}>
              Registrá a tu equipo en la Liga BA o la Liga Nacional directamente a través de nuestro canal oficial de
              WhatsApp.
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
