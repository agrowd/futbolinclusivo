"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Trophy,
  Calendar,
  Heart,
  Newspaper,
  MonitorPlay,
  Camera,
  Ticket,
  ArrowRight,
  Shield,
  Goal,
  Folder,
  MessageCircle,
  RefreshCw,
  ExternalLink,
  Radio,
} from "lucide-react";
import { WHATSAPP_INSCRIPTION_TEAM_URL } from "@/lib/whatsapp";
import { useAndarLiveData } from "@/hooks/useAndarLiveData";
import {
  formatMatchDateAr,
  formatShortDateAr,
  formatSyncTimeAr,
  hasPenaltyShootout,
  MYGOL_TOURNAMENTS_URL,
} from "@/lib/andar-live";

// Standard action buttons from legacy design
const actionButtons = [
  { label: "NOTICIAS", icon: Newspaper, href: "/novedades", color: "#008D4D", desc: "Enterate de todo" },
  { label: "RESULTADOS", icon: Goal, href: "/torneos", color: "#001A3D", desc: "Resultados en vivo" },
  { label: "EQUIPOS", icon: Shield, href: "/institucional/staff", color: "#001A3D", desc: "Staff y protagonistas" },
  { label: "VIDEOS", icon: MonitorPlay, href: "/multimedia", color: "#001A3D", desc: "Momentos únicos" },
  { label: "FOTOS", icon: Camera, href: "/multimedia/fotos", color: "#001A3D", desc: "Galería de eventos" },
  { label: "INSCRIPCIÓN", icon: Ticket, href: "/inscripcion", color: "#E67E22", desc: "Sumate a jugar" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const MEDALS = ["🥇", "🥈", "🥉", "4°"];

export default function HomeClient({ dynamicNews = [], dynamicAlbums = [], initialLiveData = null }) {
  const { liveData, isRefreshing, refreshNow } = useAndarLiveData(initialLiveData, 60000);

  const [recentFilter, setRecentFilter] = useState("all");
  const [fixtureFilter, setFixtureFilter] = useState("all");
  const [scorerFilter, setScorerFilter] = useState("global");

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const totals = liveData?.totals || null;
  const seasonYear = liveData?.seasonYear || new Date().getFullYear();
  const syncedLabel = formatSyncTimeAr(liveData?.syncedAt);

  // Partidos recientes en vivo (filtrables por Todos / AFA / LFI / Andar FC)
  const displayedRecentMatches = useMemo(() => {
    if (!liveData) return [];
    if (recentFilter === "all") return (liveData.recentMatches || []).slice(0, 4);
    return (liveData.recentMatchesByProgram?.[recentFilter] || []).slice(0, 4);
  }, [liveData, recentFilter]);

  // Fixture / próximos y pendientes en vivo (con fallback elegante a últimas finales si no quedan pendientes)
  const { displayedFixture, fixtureIsFinishedFallback } = useMemo(() => {
    if (!liveData) return { displayedFixture: [], fixtureIsFinishedFallback: false };
    const pendingList =
      fixtureFilter === "all"
        ? liveData.upcomingMatches || []
        : liveData.upcomingByProgram?.[fixtureFilter] || [];

    if (pendingList.length > 0) {
      return { displayedFixture: pendingList.slice(0, 3), fixtureIsFinishedFallback: false };
    }

    const fallbackFinished =
      fixtureFilter === "all"
        ? liveData.recentMatches || []
        : liveData.recentMatchesByProgram?.[fixtureFilter] || [];

    return { displayedFixture: fallbackFinished.slice(0, 3), fixtureIsFinishedFallback: true };
  }, [liveData, fixtureFilter]);

  // Goleadores reales en vivo (General / AFA / Andar FC)
  const displayedScorers = useMemo(() => {
    if (!liveData?.topScorers) return [];
    return (liveData.topScorers[scorerFilter] || []).slice(0, 4);
  }, [liveData, scorerFilter]);

  return (
    <div className="bg-[#000B1A] text-white min-h-screen">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[75vh] md:min-h-[85vh] flex items-center overflow-hidden py-20 md:py-0">
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 z-[1]"
        >
          <Image
            src="/hero.jpg"
            alt="La Superliga Inclusiva AFA - Fútbol Inclusivo"
            fill
            className="object-cover object-[center_35%]"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000B1A] via-[#000B1A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000B1A] via-[#000B1A]/20 to-transparent" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-[2]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-3xl"
          >
            <motion.div
              variants={itemVariants}
              className="inline-block px-5 py-2 bg-[#36b37e] rounded-full font-black text-xs tracking-wider mb-6 shadow-[0_5px_20px_rgba(54,179,126,0.3)] border border-white/20 uppercase text-white"
            >
              DESDE 1998
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 md:mb-6 leading-[0.9] tracking-tighter"
            >
              EL FÚTBOL ES <br />
              <span className="text-[#36b37e] drop-shadow-[0_0_10px_rgba(54,179,126,0.2)]">PARA TODXS.</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-base md:text-xl leading-relaxed text-white/70 mb-6 md:mb-8 max-w-xl"
            >
              Equiparamos oportunidades y construimos una sociedad más inclusiva a través del deporte más lindo del mundo.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 md:gap-6">
              <a
                href={WHATSAPP_INSCRIPTION_TEAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black font-black px-5 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl md:rounded-2xl transition-all hover:bg-[#25D366] hover:text-white hover:border-[#25D366] hover:scale-105 active:scale-95 shadow-2xl uppercase text-xs sm:text-sm tracking-wider border-2 border-white flex items-center gap-2.5"
              >
                <MessageCircle size={18} className="text-[#25D366] group-hover:text-white" />
                <span>INSCRIBIR EQUIPO</span>
              </a>
              <Link
                href="/institucional"
                className="bg-white/10 text-white font-black px-5 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl md:rounded-2xl border-2 border-white/30 transition-all hover:bg-white/20 active:scale-95 backdrop-blur-xl uppercase text-xs sm:text-sm tracking-wider"
              >
                CONOCENOS
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== ACTION GRID ===== */}
      <section className="relative z-20 px-4 md:px-6 mt-6 md:mt-12 mb-10 md:mb-16">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto max-w-7xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {actionButtons.map((btn, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={btn.href}
                  className="group block relative overflow-hidden rounded-2xl md:rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500"
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundColor: btn.color }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative p-4 sm:p-5 md:p-6 flex flex-col items-center justify-center gap-2 md:gap-3 min-h-[110px] sm:min-h-[130px] md:min-h-[150px]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-500" />
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-500 group-hover:bg-white/20 group-hover:scale-110 group-hover:rotate-3">
                        <btn.icon size={22} className="text-white md:w-6 md:h-6" strokeWidth={2} />
                      </div>
                    </div>
                    <span className="text-white font-black text-[10px] sm:text-xs md:text-sm tracking-wider text-center uppercase leading-tight">
                      {btn.label}
                    </span>
                    <span className="text-white/70 text-[9px] md:text-xs text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                      {btn.desc}
                    </span>
                  </div>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== LIGAS PRINCIPALES ===== */}
      <section className="py-8 md:py-12 bg-gradient-to-b from-[#000B1A] to-[#000814]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6 md:mb-8"
          >
            <span className="text-[#36b37e] font-black text-xs md:text-sm tracking-widest uppercase">
              Nuestras Competencias {seasonYear}
            </span>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 max-w-6xl mx-auto">
            {/* LIGA INCLUSIVA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              animate={{ y: [0, -10, 0] }}
              style={{ animation: "bounce-slow 4s ease-in-out infinite" }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#001A3D] to-[#000B1A] border-4 border-[#36b37e]/40 shadow-[0_0_60px_rgba(54,179,126,0.3)] overflow-hidden group flex flex-col items-center justify-center text-center p-6"
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 10%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 10% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 90% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 20% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 90%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 35% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 35% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%)",
                }}
              />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-[#36b37e]/50 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(54,179,126,0.4)]">
                  <Image src="/logo.png" alt="Andar FC" width={48} height={48} className="object-contain" />
                </div>
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-white mb-1">Liga Inclusiva</h3>
                <p className="text-[#36b37e] text-xs font-bold uppercase tracking-wider mb-2">
                  {totals?.lfiTournaments
                    ? `${totals.lfiTournaments} Zonas • ${totals.lfiTeams} Equipos`
                    : "Desde 1998"}
                </p>
                <p className="text-white/70 text-xs leading-relaxed mb-4 max-w-[190px]">
                  {totals?.lfiMatches
                    ? `${totals.lfiMatches} partidos y ${totals.lfiGoals} goles en ${seasonYear}`
                    : "Fútbol inclusivo para todxs"}
                </p>
                <a
                  href={MYGOL_TOURNAMENTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#36b37e] font-black text-xs uppercase tracking-wider hover:gap-2 transition-all bg-white/10 px-4 py-2 rounded-full"
                >
                  VER TORNEO <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>

            {/* SUPER LIGA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              animate={{ y: [0, -10, 0] }}
              style={{ animation: "bounce-slow 4s ease-in-out infinite", animationDelay: "2s" }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#6B1026] to-[#2B050D] border-4 border-[#75AADB]/40 shadow-[0_0_60px_rgba(117,170,219,0.3)] overflow-hidden group flex flex-col items-center justify-center text-center p-6"
            >
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 10%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 10% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 90% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 20% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 90%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 35% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 35% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%)",
                }}
              />
              <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center">
                    <Image src="/logo-afa.png" alt="AFA" width={32} height={32} className="object-contain" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/30 flex items-center justify-center">
                    <Image src="/satlogo.png" alt="SAT" width={32} height={32} className="object-contain" />
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black tracking-tight text-white mb-1">Super Liga</h3>
                <p className="text-[#75AADB] text-xs font-bold uppercase tracking-wider mb-2">
                  {totals?.afaTournaments
                    ? `${totals.afaTournaments} Divisiones • ${totals.afaTeams} Clubes`
                    : "AFA • SAT"}
                </p>
                <p className="text-white/70 text-xs leading-relaxed mb-4 max-w-[190px]">
                  {totals?.afaMatches
                    ? `${totals.afaMatches} partidos y ${totals.afaGoals} goles en ${seasonYear}`
                    : "Máxima categoría del fútbol inclusivo"}
                </p>
                <a
                  href={MYGOL_TOURNAMENTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#75AADB] font-black text-xs uppercase tracking-wider hover:gap-2 transition-all bg-white/10 px-4 py-2 rounded-full"
                >
                  VER TORNEO <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/torneos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-[#36b37e]/20 border border-white/15 hover:border-[#36b37e]/50 text-xs font-black uppercase tracking-wider text-white/90 hover:text-[#36b37e] transition-all"
            >
              <Radio size={14} className="text-[#36b37e] animate-pulse" />
              <span>Explorar Tablas, Campeones y Goleadores en Vivo</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== RECENT NEWS & LIVE RESULTS ===== */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 md:gap-12">
            {/* LATEST NEWS (DYNAMIC) */}
            <div className="space-y-8 md:space-y-12">
              <div className="flex justify-between items-end border-b border-white/5 pb-4 md:pb-8">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight uppercase">
                  Últimas Novedades
                </h2>
                <Link
                  href="/novedades"
                  className="text-[#36b37e] font-bold text-xs flex items-center gap-2 hover:gap-4 transition-all uppercase tracking-widest hidden sm:flex"
                >
                  VER TODAS <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid gap-5 md:gap-8">
                {dynamicNews.length > 0 ? (
                  dynamicNews.map((item, idx) => {
                    const isAlbum = item.type === "album";
                    const targetHref =
                      item.href || (isAlbum ? `/multimedia/fotos/${item.slug}` : `/novedades/${item.slug}`);
                    const itemDate = item.date || item.publishedAt || item.eventDate || item.createdAt;

                    return (
                      <motion.div
                        key={item._id || idx}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.6 }}
                      >
                        <Link
                          href={targetHref}
                          className="group flex flex-col sm:flex-row gap-4 bg-white/[0.02] rounded-xl md:rounded-2xl overflow-hidden border border-white/5 transition-all hover:bg-white/[0.05] hover:border-white/20 shadow-lg p-3 md:p-5"
                        >
                          <div className="relative w-full sm:w-48 md:w-56 h-40 sm:h-36 md:h-40 shrink-0 overflow-hidden rounded-lg md:rounded-xl bg-black/40">
                            <Image
                              src={item.image || item.coverImage || "/hero.jpg"}
                              alt={
                                item.coverImageAlt ||
                                (isAlbum
                                  ? `Foto de portada del álbum ${item.title} - Torneo de Fútbol Inclusivo organizado por Asociación Civil Andar y Andar FC`
                                  : item.title)
                              }
                              fill
                              sizes="(max-width: 640px) 100vw, 224px"
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {isAlbum && (
                              <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-md text-white text-[11px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-white/15">
                                <Camera size={12} className="text-[#36b37e]" />
                                <span>{item.photoCount || 0} fotos</span>
                              </div>
                            )}
                          </div>
                          <div className="p-1 md:p-2 flex flex-col justify-center min-w-0">
                            {isAlbum ? (
                              <div className="flex items-center gap-2 mb-2 md:mb-3 flex-wrap">
                                <span className="bg-[#36b37e]/15 border border-[#36b37e]/30 text-[#36b37e] text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                                  <Camera size={11} /> ÁLBUM DE FOTOS
                                </span>
                                <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">
                                  {item.category}
                                </span>
                              </div>
                            ) : (
                              <span className="text-[#36b37e] font-black text-xs tracking-wider uppercase mb-2 md:mb-3">
                                {item.category}
                              </span>
                            )}
                            <h3 className="text-white text-base md:text-lg font-black leading-tight group-hover:text-[#36b37e] transition-colors line-clamp-3">
                              {item.title}
                            </h3>
                            <p className="text-white/50 text-xs md:text-sm mt-2 md:mt-3 font-bold flex items-center gap-2">
                              <Calendar size={16} /> {formatDate(itemDate)}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed">
                    <p className="text-white/20 font-black uppercase tracking-widest text-xs">
                      Cargando novedades...
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* SIDEBAR EN VIVO (ANDAR IA) */}
            <div className="space-y-6 md:space-y-8">
              {/* LIVE SEASON SUMMARY CARD */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#004d26] to-[#002D16] rounded-xl md:rounded-2xl p-5 md:p-6 text-center shadow-2xl relative overflow-hidden group border border-[#36b37e]/25"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
                <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#36b37e]/20 border border-[#36b37e]/40 text-[#36b37e] text-[10px] font-black uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#36b37e] animate-pulse" />
                    EN VIVO • ANDAR IA
                  </div>
                  <button
                    type="button"
                    onClick={() => refreshNow({ silent: false })}
                    disabled={isRefreshing}
                    title="Actualizar datos en vivo"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
                    aria-label="Actualizar datos en vivo"
                  >
                    <RefreshCw size={13} className={isRefreshing ? "animate-spin" : ""} />
                  </button>
                </div>

                <h3 className="font-black text-lg md:text-2xl mb-1 tracking-tight uppercase text-white relative z-10">
                  Temporada {seasonYear}
                </h3>
                <p className="text-white/75 text-[11px] font-bold tracking-wider uppercase mb-4 relative z-10">
                  SUPERLIGA AFA • LIGA INCLUSIVA BA
                </p>

                {totals ? (
                  <div className="grid grid-cols-2 gap-2.5 mb-4 relative z-10 text-left">
                    <div className="bg-black/25 rounded-xl p-2.5 border border-white/10">
                      <span className="text-[10px] font-bold uppercase text-white/60 block">Torneos</span>
                      <span className="text-lg font-black text-white leading-tight">{totals.tournaments}</span>
                      <span className="text-[10px] text-[#36b37e] font-bold block">
                        {totals.afaTournaments} AFA • {totals.lfiTournaments} LFI
                      </span>
                    </div>
                    <div className="bg-black/25 rounded-xl p-2.5 border border-white/10">
                      <span className="text-[10px] font-bold uppercase text-white/60 block">Equipos</span>
                      <span className="text-lg font-black text-white leading-tight">{totals.teams}</span>
                      <span className="text-[10px] text-white/60 font-bold block">En competencia</span>
                    </div>
                    <div className="bg-black/25 rounded-xl p-2.5 border border-white/10">
                      <span className="text-[10px] font-bold uppercase text-white/60 block">Partidos</span>
                      <span className="text-lg font-black text-white leading-tight">
                        {totals.finished}
                        <span className="text-xs text-white/50 font-bold">/{totals.matches}</span>
                      </span>
                      <span className="text-[10px] text-white/60 font-bold block">
                        {totals.pending} pendientes
                      </span>
                    </div>
                    <div className="bg-black/25 rounded-xl p-2.5 border border-white/10">
                      <span className="text-[10px] font-bold uppercase text-white/60 block">Goles</span>
                      <span className="text-lg font-black text-[#36b37e] leading-tight">
                        {totals.goals.toLocaleString("es-AR")}
                      </span>
                      <span className="text-[10px] text-white/60 font-bold block">
                        {totals.distinctScorers || 0} goleadores
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/10 rounded-xl p-3 mb-4 border border-white/10 text-xs text-white/75">
                    Conectando con la plataforma Andar IA...
                  </div>
                )}

                {syncedLabel && (
                  <p className="text-[10px] font-bold text-white/60 mb-3 relative z-10">
                    Sincronizado: {syncedLabel} hs
                  </p>
                )}

                <div className="flex flex-col gap-2 relative z-10">
                  <Link
                    href="/torneos"
                    className="inline-flex items-center justify-center gap-2 w-full bg-[#36b37e] hover:bg-[#2ecc71] text-black font-black py-3 rounded-xl uppercase text-xs tracking-wider transition-all shadow-lg shadow-[#36b37e]/20"
                  >
                    <span>Ver Tablas y Resultados</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href={MYGOL_TOURNAMENTS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full bg-white/10 hover:bg-white/20 text-white font-bold py-2 rounded-xl uppercase text-[11px] tracking-wider transition-all"
                  >
                    <span>Portal Oficial MyGol</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>

              {/* PARTIDOS RECIENTES EN TIEMPO REAL */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#001229] rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/5 shadow-xl"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xs md:text-sm font-black flex items-center gap-2 tracking-wider uppercase">
                    <Calendar size={18} className="text-[#36b37e]" />
                    PARTIDOS RECIENTES
                  </h3>
                  <span className="text-[10px] font-black uppercase text-[#36b37e] bg-[#36b37e]/10 border border-[#36b37e]/25 px-2 py-0.5 rounded-full">
                    En vivo
                  </span>
                </div>

                {/* Filter Tabs */}
                <div className="grid grid-cols-4 gap-1 mb-4 bg-black/30 p-1 rounded-xl border border-white/5">
                  {[
                    { id: "all", label: "Todos" },
                    { id: "afa", label: "AFA" },
                    { id: "lfi", label: "LFI" },
                    { id: "andar", label: "Andar" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRecentFilter(tab.id)}
                      className={`py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                        recentFilter === tab.id
                          ? "bg-[#36b37e] text-black shadow"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3">
                  {displayedRecentMatches.length > 0 ? (
                    displayedRecentMatches.map((match) => {
                      const hasPen = hasPenaltyShootout(match);
                      return (
                        <a
                          key={match.id}
                          href={match.tournamentUrl || MYGOL_TOURNAMENTS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white hover:bg-gray-50 rounded-xl p-3 text-black shadow-lg border border-black/5 transition-transform hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1.5">
                            <span className="truncate text-[#007A3D]">
                              {match.shortTournamentName} • {match.matchday}
                            </span>
                            <span className="shrink-0">{formatShortDateAr(match.date)}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex-1 text-right font-black text-[11px] md:text-xs uppercase tracking-tight leading-tight line-clamp-2">
                              {match.homeTeam}
                            </div>
                            <div className="flex flex-col items-center shrink-0">
                              <div className="bg-gray-100 px-3 py-1.5 rounded-lg font-black text-sm md:text-base flex gap-1.5 shadow-inner border border-gray-200">
                                <span>{match.homeScore ?? "-"}</span>
                                <span className="opacity-30 font-light">-</span>
                                <span>{match.visitorScore ?? "-"}</span>
                              </div>
                              {hasPen && (
                                <span className="text-[9px] font-extrabold text-[#007A3D] mt-0.5">
                                  pen. {match.homePenalties}-{match.visitorPenalties}
                                </span>
                              )}
                            </div>
                            <div className="flex-1 text-left font-black text-[11px] md:text-xs uppercase tracking-tight leading-tight line-clamp-2">
                              {match.visitorTeam}
                            </div>
                          </div>
                        </a>
                      );
                    })
                  ) : (
                    <div className="text-center py-6 bg-white/5 rounded-xl border border-white/10 text-xs text-white/50">
                      Sin partidos registrados para este filtro.
                    </div>
                  )}
                </div>

                <Link
                  href="/torneos?tab=partidos"
                  className="mt-4 flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-[#36b37e] text-white hover:text-black font-black py-3 rounded-xl uppercase text-xs tracking-wider transition-all border border-white/10"
                >
                  <span>Ver Todos los Resultados</span>
                  <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PHOTO GALLERIES & EVENT ALBUMS SECTION ===== */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-[#000814] via-[#001229]/60 to-[#000B1A] border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#36b37e]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8 md:mb-12 border-b border-white/10 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36b37e]/15 border border-[#36b37e]/30 text-[#36b37e] text-[11px] font-black uppercase tracking-wider mb-3">
                <Camera size={14} />
                <span>Galerías de Fotos Oficiales</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                Momentos de las Jornadas
              </h2>
              <p className="text-white/50 text-xs sm:text-sm mt-1.5 max-w-xl">
                Reviví cada fecha disputada, mirá las fotos oficiales de los partidos y descargalas en alta calidad.
              </p>
            </div>

            <Link
              href="/multimedia/fotos"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#36b37e] hover:bg-[#2ecc71] text-black font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#36b37e]/20"
            >
              <span>Ver Todas las Galerías</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {dynamicAlbums.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {dynamicAlbums.map((album, idx) => {
                const dateStr = album.eventDate
                  ? new Date(album.eventDate).toLocaleDateString("es-AR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "";

                return (
                  <motion.div
                    key={album._id || idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                  >
                    <Link
                      href={`/multimedia/fotos/${album.slug}`}
                      className="group flex flex-col h-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-[#36b37e]/50 rounded-3xl overflow-hidden transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1.5"
                    >
                      <div className="relative w-full aspect-16/10 bg-black/60 overflow-hidden">
                        {album.coverImage ? (
                          <Image
                            src={album.coverImage}
                            alt={album.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover group-hover:scale-108 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/20">
                            <Folder size={48} />
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                        <div className="absolute top-3 left-3 bg-[#00132B]/90 backdrop-blur-md border border-white/15 text-[#36b37e] text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider">
                          {album.category}
                        </div>

                        <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/15">
                          <Camera size={13} className="text-[#36b37e]" />
                          <span>{album.photoCount || (album.photos ? album.photos.length : 0)} fotos</span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            {dateStr && (
                              <p className="text-[11px] text-white/50 font-bold flex items-center gap-1.5 uppercase tracking-wider">
                                <Calendar size={13} className="text-[#36b37e]" />
                                <span>{dateStr}</span>
                              </p>
                            )}
                            {album.title && album.title.includes("@") && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#E1306C] bg-[#E1306C]/10 px-2 py-0.5 rounded-full border border-[#E1306C]/20">
                                <Camera size={10} />
                                <span>{album.title.match(/@([a-zA-Z0-9_.]+)/)?.[0]}</span>
                              </span>
                            )}
                          </div>
                          <h3 className="text-base sm:text-lg font-black uppercase text-white tracking-tight group-hover:text-[#36b37e] transition-colors line-clamp-2 leading-snug">
                            {album.title}
                          </h3>
                        </div>

                        {album.photos && album.photos.length > 1 && (
                          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                            <div className="flex items-center -space-x-2 overflow-hidden">
                              {album.photos.slice(1, 4).map((p, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="w-8 h-8 rounded-full border-2 border-[#00132B] overflow-hidden bg-black/50 relative shrink-0"
                                >
                                  <img src={p.url} alt="" className="w-full h-full object-cover" />
                                </div>
                              ))}
                              {album.photoCount > 4 && (
                                <div className="w-8 h-8 rounded-full border-2 border-[#00132B] bg-[#36b37e] text-black text-[10px] font-black flex items-center justify-center shrink-0">
                                  +{album.photoCount - 4}
                                </div>
                              )}
                            </div>

                            <span className="text-xs font-bold text-[#36b37e] flex items-center gap-1 group-hover:gap-2 transition-all">
                              <span>Ver Fotos</span>
                              <ArrowRight size={14} />
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-10 text-center">
              <Camera size={48} className="mx-auto text-white/20 mb-3" />
              <p className="text-sm font-bold text-white uppercase">
                Próximamente estaremos publicando las galerías oficiales
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== COMPETENCIA SECTION (100% REAL-TIME FROM ANDAR IA) ===== */}
      <section className="bg-[#000B1A] border-y border-white/5 relative overflow-hidden py-10 md:py-16 lg:py-20">
        <div className="absolute top-32 left-1/2 -translate-x-1/2 opacity-[0.03] select-none pointer-events-none whitespace-nowrap hidden lg:block">
          <span className="text-[240px] font-black uppercase tracking-tighter text-white">Competencia</span>
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4 uppercase text-white">
              Competencia
            </h2>
            <div className="w-48 h-2 bg-[#36b37e] mx-auto rounded-full shadow-[0_0_30px_rgba(54,179,126,0.4)] mb-4" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-white/75">
              <span className="w-2 h-2 rounded-full bg-[#36b37e] animate-pulse" />
              <span>
                Tiempo real • Andar IA {syncedLabel ? `• Act. ${syncedLabel} hs` : ""}
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {/* CARD 1: FIXTURE / PARTIDOS PENDIENTES EN VIVO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
              className="relative bg-gradient-to-br from-[#001229] to-[#000814] border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br from-[#36b37e]/20 to-[#36b37e]/5 rounded-xl flex items-center justify-center">
                    <Calendar className="text-[#36b37e]" size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-lg font-black tracking-wider uppercase text-white">Fixture</h3>
                    <p className="text-[10px] font-bold text-white/50 uppercase">
                      {fixtureIsFinishedFallback
                        ? "Últimas finales disputadas"
                        : `${totals?.pending ?? 0} partidos por definir`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1 mb-4 bg-black/30 p-1 rounded-xl border border-white/5">
                {[
                  { id: "all", label: "Todos" },
                  { id: "andar", label: "Andar" },
                  { id: "afa", label: "AFA" },
                  { id: "lfi", label: "LFI" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFixtureFilter(tab.id)}
                    className={`py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                      fixtureFilter === tab.id
                        ? "bg-[#36b37e] text-black shadow"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 flex flex-col gap-2.5 mb-5">
                {displayedFixture.length > 0 ? (
                  displayedFixture.map((f) => (
                    <a
                      key={f.id}
                      href={f.tournamentUrl || MYGOL_TOURNAMENTS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-center transition-colors block"
                    >
                      <span className="text-[9px] md:text-[10px] font-black tracking-wider text-[#36b37e] block mb-1 uppercase truncate">
                        {f.program === "Superliga AFA Somos Todos" ? "AFA" : "LFI"} • {f.shortTournamentName} ({f.matchday})
                      </span>
                      <p className="font-black text-xs md:text-sm text-white mb-1 leading-tight">
                        {f.homeTeam}{" "}
                        {f.status === "finished" && f.homeScore != null ? (
                          <span className="text-[#36b37e] px-1">
                            {f.homeScore}-{f.visitorScore}
                          </span>
                        ) : (
                          <span className="text-white/40 px-1">vs</span>
                        )}{" "}
                        {f.visitorTeam}
                      </p>
                      <p className="text-[10px] md:text-xs text-white/55 font-bold">
                        {formatMatchDateAr(f.date)}
                        {f.status === "pending" ? " • Pendiente" : ""}
                      </p>
                    </a>
                  ))
                ) : (
                  <div className="p-6 bg-white/5 rounded-xl border border-white/10 text-center text-xs text-white/50">
                    Consultá el calendario completo en Torneos.
                  </div>
                )}
              </div>

              <Link
                href="/torneos?tab=partidos"
                className="w-full bg-white/5 hover:bg-[#36b37e] text-white hover:text-black font-black py-3 md:py-4 rounded-xl text-center transition-all border border-white/10 uppercase text-xs tracking-wider"
              >
                VER FIXTURE COMPLETO
              </Link>
            </motion.div>

            {/* CARD 2: GOLEADORES REALES EN VIVO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="relative bg-gradient-to-br from-[#001229] to-[#000814] border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-4 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br from-[#36b37e]/20 to-[#36b37e]/5 rounded-xl flex items-center justify-center">
                    <Trophy className="text-[#36b37e]" size={20} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-sm md:text-lg font-black tracking-wider uppercase text-white">Goleadores</h3>
                    <p className="text-[10px] font-bold text-white/50 uppercase">
                      Actas oficiales {seasonYear}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 mb-4 bg-black/30 p-1 rounded-xl border border-white/5">
                {[
                  { id: "global", label: "General" },
                  { id: "afa", label: "AFA" },
                  { id: "andar", label: "Andar FC" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setScorerFilter(tab.id)}
                    className={`py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                      scorerFilter === tab.id
                        ? "bg-[#36b37e] text-black shadow"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 flex flex-col gap-2.5 mb-5">
                {displayedScorers.length > 0 ? (
                  displayedScorers.map((p, i) => (
                    <div
                      key={`${p.playerId}-${p.tournamentId}-${i}`}
                      className="flex justify-between items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-base font-black w-6 text-center shrink-0">
                          {MEDALS[i] || `${i + 1}°`}
                        </span>
                        <div className="min-w-0">
                          <p className="font-black text-xs md:text-sm uppercase text-white truncate">
                            {p.playerName}
                          </p>
                          <p className="text-[10px] text-white/60 uppercase truncate">
                            {p.teamName} • {p.shortTournamentName}
                          </p>
                        </div>
                      </div>
                      <span className="bg-[#36b37e] text-black font-black px-3 py-1 rounded-lg text-sm shrink-0">
                        {p.goals}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="p-6 bg-white/5 rounded-xl border border-white/10 text-center text-xs text-white/50">
                    Sin goleadores cargados para esta categoría.
                  </div>
                )}
              </div>

              <Link
                href="/torneos?tab=goleadores"
                className="w-full bg-white/5 hover:bg-[#36b37e] text-white hover:text-black font-black py-3 md:py-4 rounded-xl text-center transition-all border border-white/10 uppercase text-xs tracking-wider"
              >
                TABLA COMPLETA DE GOLEADORES
              </Link>
            </motion.div>

            {/* CARD 3: PARTICIPÁ / TEMPORADA OFICIAL */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -8 }}
              className="relative bg-gradient-to-br from-[#1a5e42] via-[#0d3d2a] to-[#000B1A] border-2 border-[#36b37e]/60 rounded-2xl p-5 md:p-6 flex flex-col group"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#36b37e]/20 rounded-full blur-[120px] -mr-48 -mt-48" />
              <div className="flex items-center gap-3 mb-4 md:mb-5 relative z-10">
                <div className="w-11 h-11 bg-[#36b37e] rounded-xl flex items-center justify-center border border-white/30">
                  <Heart className="text-white" size={22} fill="currentColor" />
                </div>
                <h3 className="text-sm md:text-lg font-black tracking-wider uppercase text-white">Participá</h3>
              </div>
              <div className="flex-1 flex flex-col gap-3 md:gap-4 mb-4 md:mb-6 relative z-10">
                <p className="text-white text-lg font-black leading-tight uppercase">
                  Sumate a la liga más grande del país.
                </p>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 mt-auto space-y-2">
                  <span className="text-[10px] font-black tracking-wider text-[#36b37e] block uppercase">
                    Temporada Oficial {seasonYear}
                  </span>
                  <p className="font-black text-xl text-white uppercase">Superliga Inclusiva AFA & LFI</p>
                  <p className="text-xs text-white/75 font-bold">
                    {totals
                      ? `${totals.tournaments} torneos activos • ${totals.teams} equipos • ${totals.goals.toLocaleString("es-AR")} goles`
                      : "Fechas oficiales en Predio Ezeiza y Moreno"}
                  </p>
                  {liveData?.afaChampions && liveData.afaChampions.filter((c) => c.champion).length > 0 && (
                    <div className="pt-2 border-t border-white/15 text-[11px] text-white/80">
                      <span className="text-[#36b37e] font-black uppercase block mb-1">
                        Campeones AFA {seasonYear}:
                      </span>
                      <p className="leading-snug text-white/85 font-semibold">
                        {liveData.afaChampions
                          .filter((c) => c.champion)
                          .slice(0, 3)
                          .map((c) => `${c.champion} (${c.shortName.split(" ").pop()})`)
                          .join(" • ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <Link
                href="/inscripcion"
                className="relative z-10 w-full bg-[#36b37e] hover:bg-[#2ecc71] text-black font-black py-3 md:py-4 rounded-xl text-center hover:shadow-[0_0_40px_rgba(54,179,126,0.6)] uppercase text-sm tracking-wider transition-all"
              >
                INSCRIBITE AHORA
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
