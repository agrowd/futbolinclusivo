import { Trophy, Medal, Info, MessageCircle, ExternalLink, Radio } from "lucide-react";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import { WHATSAPP_INSCRIPTION_TEAM_URL } from "@/lib/whatsapp";
import { getAndarLiveData, formatSyncTimeAr, MYGOL_TOURNAMENTS_URL } from "@/lib/andar-live";

export const revalidate = 60;

export const metadata = {
  title: "Liga de Fútbol Inclusiva BA",
  description: "El torneo más grande de la Provincia de Buenos Aires para personas con y sin discapacidad.",
};

export default async function LigaBA() {
  const liveData = await getAndarLiveData({ revalidate: 60 });
  const lfiZones = liveData?.lfiZones || [];
  const totals = liveData?.totals || null;
  const seasonYear = liveData?.seasonYear || new Date().getFullYear();
  const syncedLabel = formatSyncTimeAr(liveData?.syncedAt);

  return (
    <div style={{ background: "#000B1A", color: "#fff", minHeight: "100vh" }}>
      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(to bottom, #001A3D, #000B1A)",
          padding: "140px 0 60px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              background: "rgba(0,141,77,0.1)",
              color: "var(--color-primary-light)",
              padding: "8px 16px",
              borderRadius: "4px",
              marginBottom: "24px",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            LIGA BUENOS AIRES • TEMPORADA {seasonYear}
          </div>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 900,
              marginBottom: "24px",
              letterSpacing: "-1.5px",
            }}
          >
            Liga de Fútbol Inclusiva BA
          </h1>
          <p
            style={{
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Creando valores a través del deporte sistemático. El torneo más grande de la provincia.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section" style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ display: "grid", gap: "60px" }}>
            <FadeIn>
              <div
                style={{
                  background: "rgba(255,255,255,0.02)",
                  padding: "40px",
                  borderRadius: "20px",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <h2
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    color: "var(--color-primary-light)",
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                  }}
                >
                  <Info size={24} /> INSTITUCIONAL E HISTORIA
                </h2>
                <div
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "1.1rem",
                    lineHeight: 1.7,
                    display: "grid",
                    gap: "20px",
                  }}
                >
                  <p>
                    La Liga de Fútbol Inclusiva es un evento sistemático de fútbol para personas con y sin discapacidad
                    creado por la Asociación Civil Andar.
                  </p>
                  <p>
                    Desde 1998, en la ciudad de Moreno, trabajamos valores y equiparamos oportunidades, construyendo una
                    sociedad más inclusiva a través del deporte más popular.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                  <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "20px", letterSpacing: "-0.5px" }}>
                    EL MÉTODO DEL TESTEO
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7, fontSize: "1.05rem" }}>
                    Evaluamos capacidades técnicas, tácticas y estratégicas para garantizar la equidad competitiva. Cada
                    equipo juega con pares de habilidades similares, brindando oportunidades reales a todxs.
                  </p>
                  <div
                    style={{
                      marginTop: "30px",
                      background: "rgba(41,128,185,0.1)",
                      border: "1px solid rgba(41,128,185,0.25)",
                      padding: "20px",
                      borderRadius: "12px",
                      color: "#75AADB",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                    }}
                  >
                    Cabe señalar que la inclusión con equipos integrados por personas con y sin discapacidad es un eje
                    central de este movimiento.
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#36b37e]/15 to-transparent border border-[#36b37e]/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center shadow-xl">
                  <div className="w-16 h-16 rounded-2xl bg-[#36b37e]/20 text-[#36b37e] flex items-center justify-center mb-4">
                    <Trophy size={32} />
                  </div>
                  <h3 className="text-xl font-black uppercase text-white mb-2">Equidad y Convivencia</h3>
                  <p className="text-xs text-white/65 leading-relaxed max-w-xs">
                    El sistema de testeo garantiza que cada jugador y equipo compita en un entorno adaptado y formativo.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* ZONAS DE COMPETENCIA EN TIEMPO REAL (ANDAR IA) */}
            <FadeIn delay={0.2}>
              <div>
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#36b37e]/15 border border-[#36b37e]/30 text-[#36b37e] text-xs font-black uppercase tracking-widest mb-4">
                    <Radio size={14} className="animate-pulse" />
                    <span>
                      Datos en Tiempo Real • Andar IA {syncedLabel ? `• Act. ${syncedLabel} hs` : ""}
                    </span>
                  </div>
                  <h2 style={{ fontSize: "2.2rem", fontWeight: 900, letterSpacing: "-1px" }}>
                    ZONAS Y POSICIONES {seasonYear}
                  </h2>
                  {totals && (
                    <p className="text-white/65 text-sm sm:text-base mt-2 font-semibold">
                      {totals.lfiTournaments} zonas oficiales • {totals.lfiTeams} equipos • {totals.lfiMatches} partidos •{" "}
                      {totals.lfiGoals.toLocaleString("es-AR")} goles registrados
                    </p>
                  )}
                </div>

                {lfiZones.length > 0 ? (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                      gap: "24px",
                    }}
                  >
                    {lfiZones.map((zone) => {
                      const topTeam = zone.champion || zone.leader || "En competencia";
                      return (
                        <a
                          key={zone.id}
                          href={zone.url || MYGOL_TOURNAMENTS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: "18px",
                            padding: "26px",
                            position: "relative",
                            overflow: "hidden",
                            transition: "all 0.3s",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            textDecoration: "none",
                            color: "#fff",
                          }}
                          className="hover:bg-white/10 hover:border-[#36b37e]/50 hover:-translate-y-1"
                        >
                          <Trophy
                            size={80}
                            color="rgba(255,255,255,0.03)"
                            style={{ position: "absolute", right: "-10px", top: "-10px" }}
                          />
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#36b37e]/15 text-[#36b37e] border border-[#36b37e]/30">
                                {zone.champion ? "Campeón" : "Líder de Zona"}
                              </span>
                              <span className="text-[11px] font-bold text-white/50">
                                {zone.teamsCount} equipos
                              </span>
                            </div>

                            <h3
                              style={{
                                fontSize: "1.45rem",
                                fontWeight: 900,
                                marginBottom: "18px",
                                color: "#36b37e",
                                textTransform: "uppercase",
                              }}
                            >
                              {zone.shortName}
                            </h3>

                            <div style={{ display: "grid", gap: "10px" }}>
                              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                                  <Medal size={19} color="#FFD700" className="shrink-0" />
                                  <span className="font-extrabold text-sm truncate">{topTeam}</span>
                                </div>
                                {zone.leaderPts != null && (
                                  <span className="text-xs font-black text-[#36b37e] shrink-0">
                                    {zone.leaderPts} pts
                                  </span>
                                )}
                              </div>

                              {zone.runnerUp && (
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                                    <Medal size={19} color="#C0C0C0" className="shrink-0" />
                                    <span className="text-white/70 text-sm font-semibold truncate">{zone.runnerUp}</span>
                                  </div>
                                  {zone.runnerUpPts != null && (
                                    <span className="text-xs font-bold text-white/50 shrink-0">
                                      {zone.runnerUpPts} pts
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            {zone.topScorer && (
                              <p className="text-[11px] text-white/55 mt-4 pt-3 border-t border-white/10">
                                Goleador: <strong className="text-white/85">{zone.topScorer.playerName}</strong> ({zone.topScorer.goals})
                              </p>
                            )}
                          </div>

                          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-white/55">
                            <span>
                              {zone.finishedCount}/{zone.matchesCount} PJ • {zone.goalsCount} goles
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#36b37e]">
                              MyGol <ExternalLink size={12} />
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
                    <p className="text-white/65 mb-4">Consultá todas las zonas y tablas en vivo en nuestra sección de Torneos.</p>
                    <Link
                      href="/torneos"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#36b37e] text-black font-black text-xs uppercase tracking-wider"
                    >
                      Ver Torneos en Vivo
                    </Link>
                  </div>
                )}

                <div className="text-center mt-10">
                  <Link
                    href="/torneos"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#36b37e] hover:bg-[#2ecc71] text-black font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#36b37e]/20"
                  >
                    <Trophy size={16} />
                    <span>Ver Tablas Completas y Goleadores en Vivo</span>
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <section
        style={{
          padding: "80px 0",
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "20px" }}>¿QUERÉS SER PARTE?</h2>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "40px", fontSize: "1.1rem" }}>
            Inscribí a tu institución ahora mismo o consultá los documentos y planillas oficiales.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <a
              href={WHATSAPP_INSCRIPTION_TEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg flex items-center gap-2"
              style={{ background: "#25D366", color: "#fff", fontWeight: 800 }}
            >
              <MessageCircle size={20} />
              <span>INSCRIBIR EQUIPO</span>
            </a>
            <Link
              href="/multimedia/documentos-utiles"
              className="btn btn-lg"
              style={{ background: "rgba(255,255,255,0.05)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              DOCUMENTOS Y PLANILLAS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
