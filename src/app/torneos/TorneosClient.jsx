"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Trophy,
  Sparkles,
  ExternalLink,
  Calendar,
  BarChart3,
  ShieldCheck,
  Users,
  MessageCircle,
  RefreshCw,
  Medal,
  Target,
  Radio,
} from "lucide-react";
import { WHATSAPP_INSCRIPTION_TEAM_URL, WHATSAPP_INSCRIPTION_ESCUELA_URL } from "@/lib/whatsapp";
import { useAndarLiveData } from "@/hooks/useAndarLiveData";
import {
  formatMatchDateAr,
  formatShortDateAr,
  formatSyncTimeAr,
  hasPenaltyShootout,
  MYGOL_TOURNAMENTS_URL,
} from "@/lib/andar-live";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function TorneosClient({ initialLiveData = null }) {
  const { liveData, isRefreshing, refreshNow } = useAndarLiveData(initialLiveData, 60000);

  const [activeTab, setActiveTab] = useState("torneos"); // "torneos" | "partidos" | "goleadores" | "andar"
  const [programFilter, setProgramFilter] = useState("all"); // "all" | "afa" | "lfi"
  const [selectedTournamentId, setSelectedTournamentId] = useState(
    initialLiveData?.tournaments?.[0]?.id ?? null
  );
  const [matchesMode, setMatchesMode] = useState("recent"); // "recent" | "pending"
  const [matchesScope, setMatchesScope] = useState("all"); // "all" | "afa" | "lfi" | "andar"
  const [scorerScope, setScorerScope] = useState("global"); // "global" | "afa" | "lfi" | "andar"

  // Read optional ?tab= query param on mount without breaking static prerendering
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab && ["torneos", "partidos", "goleadores", "andar"].includes(tab)) {
      setActiveTab(tab);
    }
  }, []);

  const totals = liveData?.totals || null;
  const seasonYear = liveData?.seasonYear || new Date().getFullYear();
  const syncedLabel = formatSyncTimeAr(liveData?.syncedAt);

  const filteredTournaments = useMemo(() => {
    const list = liveData?.tournaments || [];
    if (programFilter === "afa") return list.filter((t) => t.program === "Superliga AFA Somos Todos");
    if (programFilter === "lfi") return list.filter((t) => t.program !== "Superliga AFA Somos Todos");
    return list;
  }, [liveData, programFilter]);

  useEffect(() => {
    if (filteredTournaments.length === 0) return;
    if (!filteredTournaments.some((t) => t.id === selectedTournamentId)) {
      setSelectedTournamentId(filteredTournaments[0].id);
    }
  }, [filteredTournaments, selectedTournamentId]);

  const selectedTournament = useMemo(
    () => filteredTournaments.find((t) => t.id === selectedTournamentId) || filteredTournaments[0] || null,
    [filteredTournaments, selectedTournamentId]
  );

  const displayedMatches = useMemo(() => {
    if (!liveData) return [];
    if (matchesMode === "recent") {
      return matchesScope === "all"
        ? liveData.recentMatches || []
        : liveData.recentMatchesByProgram?.[matchesScope] || [];
    }
    return matchesScope === "all"
      ? liveData.upcomingMatches || []
      : liveData.upcomingByProgram?.[matchesScope] || [];
  }, [liveData, matchesMode, matchesScope]);

  const displayedScorers = useMemo(() => {
    if (!liveData?.topScorers) return [];
    return liveData.topScorers[scorerScope] || [];
  }, [liveData, scorerScope]);

  return (
    <div className="bg-[#000B1A] text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-16 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#001A3D] via-[#00142A] to-[#000B1A]">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#36b37e_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="container relative z-10 px-4 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#36b37e]/15 border border-[#36b37e]/30 text-[#36b37e] text-xs font-black uppercase tracking-widest mb-6 shadow-lg shadow-[#36b37e]/10"
          >
            <Radio size={14} className="animate-pulse" />
            <span>Datos en Tiempo Real • Andar IA & MyGol {seasonYear}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white mb-6"
          >
            Torneos y <span className="text-[#36b37e]">Competencias</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mb-6 font-medium"
          >
            Seguí en tiempo real las tablas de posiciones, resultados oficiales, campeones y goleadores de la{" "}
            <strong className="text-white">Liga Inclusiva</strong> y la{" "}
            <strong className="text-white">Super Liga AFA</strong> sincronizados automáticamente con{" "}
            <strong className="text-[#36b37e]">Andar IA</strong>.
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-white/75">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#36b37e] animate-pulse" />
              {syncedLabel ? `Última sincronización: ${syncedLabel} hs` : "Conectado en vivo"}
            </span>
            <button
              type="button"
              onClick={() => refreshNow({ silent: false })}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#36b37e]/15 hover:bg-[#36b37e]/25 border border-[#36b37e]/40 text-[#36b37e] uppercase tracking-wider cursor-pointer transition-all"
            >
              <RefreshCw size={13} className={isRefreshing ? "animate-spin" : ""} />
              <span>{isRefreshing ? "Actualizando..." : "Actualizar ahora"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ===== LAS 2 PELOTAS INTERACTIVAS (CENTRAL SECTION) ===== */}
      <section className="py-14 md:py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-20">
            {/* PELOTA 1: LIGA INCLUSIVA */}
            <motion.a
              href={MYGOL_TOURNAMENTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 0.5 },
                scale: { duration: 0.5 },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[#001A3D] to-[#000B1A] border-4 border-[#36b37e]/50 hover:border-[#36b37e] shadow-[0_0_60px_rgba(54,179,126,0.35)] hover:shadow-[0_0_90px_rgba(54,179,126,0.6)] overflow-hidden group flex flex-col items-center justify-center text-center p-6 sm:p-8 cursor-pointer transition-all duration-500 hover:scale-105 active:scale-95"
            >
              <div
                className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 10%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 10% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 90% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 20% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 90%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 35% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 35% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 border-2 border-[#36b37e]/50 flex items-center justify-center mb-3 sm:mb-4 shadow-[0_0_25px_rgba(54,179,126,0.5)] group-hover:scale-110 group-hover:border-[#36b37e] transition-transform duration-300">
                  <Image src="/logo.png" alt="Andar FC" width={56} height={56} className="object-contain" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1 uppercase">
                  Liga Inclusiva
                </h3>

                <p className="text-[#36b37e] text-xs sm:text-sm font-black uppercase tracking-wider mb-2">
                  {totals?.lfiTournaments
                    ? `${totals.lfiTournaments} Zonas • ${totals.lfiTeams} Equipos`
                    : "Desde 1998"}
                </p>

                <p className="text-white/75 text-xs sm:text-sm leading-relaxed mb-4 max-w-[220px]">
                  {totals?.lfiMatches
                    ? `${totals.lfiMatches} partidos y ${totals.lfiGoals} goles oficiales en ${seasonYear}`
                    : "Fútbol inclusivo para todxs"}
                </p>

                <span className="inline-flex items-center gap-2 text-white font-black text-xs sm:text-sm uppercase tracking-wider bg-[#36b37e] hover:bg-[#20ba59] px-5 py-2.5 rounded-full shadow-lg shadow-[#36b37e]/30 group-hover:gap-3 transition-all duration-300">
                  <span>VER EN MYGOL</span>
                  <ExternalLink size={15} />
                </span>
              </div>
            </motion.a>

            {/* PELOTA 2: SUPER LIGA AFA */}
            <motion.a
              href={MYGOL_TOURNAMENTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.15 },
                scale: { duration: 0.5, delay: 0.15 },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 },
              }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[#6B1026] to-[#2B050D] border-4 border-[#75AADB]/50 hover:border-[#75AADB] shadow-[0_0_60px_rgba(117,170,219,0.35)] hover:shadow-[0_0_90px_rgba(117,170,219,0.6)] overflow-hidden group flex flex-col items-center justify-center text-center p-6 sm:p-8 cursor-pointer transition-all duration-500 hover:scale-105 active:scale-95"
            >
              <div
                className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 20% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 10%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 20%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 10% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 90% 50%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 20% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 50% 90%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 80% 80%, transparent 8%, #000 8%, #000 12%, transparent 12%), radial-gradient(circle at 35% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 35%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 35% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%), radial-gradient(circle at 65% 65%, transparent 6%, #000 6%, #000 10%, transparent 10%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-2.5 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center shadow-md">
                    <Image src="/logo-afa.png" alt="AFA" width={38} height={38} className="object-contain" />
                  </div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center shadow-md">
                    <Image src="/satlogo.png" alt="SAT" width={38} height={38} className="object-contain" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1 uppercase">
                  Super Liga
                </h3>

                <p className="text-[#75AADB] text-xs sm:text-sm font-black uppercase tracking-wider mb-2">
                  {totals?.afaTournaments
                    ? `${totals.afaTournaments} Divisiones • ${totals.afaTeams} Clubes`
                    : "AFA & SAT"}
                </p>

                <p className="text-white/75 text-xs sm:text-sm leading-relaxed mb-4 max-w-[220px]">
                  {totals?.afaMatches
                    ? `${totals.afaMatches} partidos y ${totals.afaGoals} goles oficiales en ${seasonYear}`
                    : "Máxima categoría del fútbol inclusivo"}
                </p>

                <span className="inline-flex items-center gap-2 text-white font-black text-xs sm:text-sm uppercase tracking-wider bg-[#75AADB] hover:bg-[#5b95cb] px-5 py-2.5 rounded-full shadow-lg shadow-[#75AADB]/30 group-hover:gap-3 transition-all duration-300">
                  <span>VER EN MYGOL</span>
                  <ExternalLink size={15} />
                </span>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ===== LIVE METRICS STRIP & AFA CHAMPIONS ===== */}
      {totals && (
        <section className="py-12 border-t border-white/10 bg-[#001026]/60">
          <div className="container mx-auto px-4 max-w-6xl space-y-12">
            {/* LIVE KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { label: "Torneos Activos", value: totals.tournaments, sub: `${totals.afaTournaments} AFA • ${totals.lfiTournaments} LFI`, color: "#36b37e" },
                { label: "Equipos", value: totals.teams, sub: `${totals.afaTeams} AFA • ${totals.lfiTeams} LFI`, color: "#75AADB" },
                { label: "Partidos Jugados", value: `${totals.finished}/${totals.matches}`, sub: `${totals.pending} pendientes`, color: "#f59e0b" },
                { label: "Goles Oficiales", value: totals.goals.toLocaleString("es-AR"), sub: `${totals.recordedGoalEvents || totals.goals} en actas`, color: "#36b37e" },
                { label: "Goleadores", value: totals.distinctScorers || 0, sub: `Temporada ${seasonYear}`, color: "#a78bfa" },
              ].map((kpi, idx) => (
                <div
                  key={idx}
                  className="bg-[#000B1A] border border-white/10 rounded-2xl p-4 sm:p-5 text-center shadow-lg"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">
                    {kpi.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: kpi.color }}>
                    {kpi.value}
                  </p>
                  <p className="text-[11px] font-bold text-white/55 mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* CUADRO DE CAMPEONES SUPERLIGA AFA SOMOS TODOS */}
            {liveData?.afaChampions && liveData.afaChampions.length > 0 && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#75AADB] block mb-1">
                      Superliga Inclusiva AFA Somos Todos {seasonYear}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white flex items-center gap-2.5">
                      <Trophy className="text-amber-400" size={26} />
                      <span>Cuadro de Campeones AFA</span>
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {liveData.afaChampions.map((div) => (
                    <a
                      key={div.id}
                      href={div.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-gradient-to-b from-[#6B1026]/35 to-[#000B1A] border border-[#75AADB]/30 hover:border-[#75AADB] rounded-2xl p-4 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-lg"
                    >
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#75AADB] block mb-2">
                          {div.shortName}
                        </span>
                        <div className="flex items-center gap-2 mb-1.5">
                          <Medal size={18} className="text-amber-400 shrink-0" />
                          <p className="text-sm font-black uppercase text-white group-hover:text-[#75AADB] transition-colors leading-tight">
                            {div.champion || div.leader || "En definición"}
                          </p>
                        </div>
                        {div.runnerUp && (
                          <p className="text-[11px] text-white/60 font-bold pl-6">
                            Subcampeón: {div.runnerUp}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-bold text-white/50 uppercase">
                        <span>{div.teamsCount} clubes • {div.goalsCount} goles</span>
                        <ExternalLink size={12} className="text-[#75AADB]" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===== LIVE INTERACTIVE EXPLORER (TABLAS, PARTIDOS, GOLEADORES, ANDAR FC) ===== */}
      <section className="py-16 border-t border-white/10 bg-[#000814]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#36b37e] block mb-2">
                Centro de Competición En Vivo
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Tablas, Resultados y Goleadores {seasonYear}
              </h2>
            </div>

            {/* Explorer Mode Tabs */}
            <div className="flex flex-wrap gap-2 bg-[#001229] p-1.5 rounded-2xl border border-white/10">
              {[
                { id: "torneos", label: "Tablas y Torneos", icon: BarChart3 },
                { id: "partidos", label: "Partidos", icon: Calendar },
                { id: "goleadores", label: "Goleadores", icon: Target },
                { id: "andar", label: "Andar FC", icon: ShieldCheck },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === t.id
                        ? "bg-[#36b37e] text-black shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon size={14} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {!liveData ? (
            <div className="bg-[#001229] border border-white/10 rounded-3xl p-10 text-center">
              <p className="text-white/70 font-bold mb-4">
                Cargando datos en tiempo real desde Andar IA...
              </p>
              <a
                href={MYGOL_TOURNAMENTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#36b37e] text-black font-black text-xs uppercase tracking-wider"
              >
                <span>Abrir en MyGol</span>
                <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <>
              {/* TAB 1: TABLAS Y TORNEOS */}
              {activeTab === "torneos" && (
                <div className="space-y-6">
                  {/* Program Filter */}
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: "all", label: `Todos (${liveData.tournaments?.length || 0})` },
                      { id: "afa", label: `Superliga AFA (${totals?.afaTournaments || 0})` },
                      { id: "lfi", label: `Liga Inclusiva BA (${totals?.lfiTournaments || 0})` },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setProgramFilter(f.id)}
                        className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border transition-all cursor-pointer ${
                          programFilter === f.id
                            ? "bg-white text-black border-white"
                            : "bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {/* Tournament Pills */}
                  <div className="flex flex-wrap gap-2">
                    {filteredTournaments.map((t) => {
                      const isAfa = t.program === "Superliga AFA Somos Todos";
                      const active = selectedTournament?.id === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTournamentId(t.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wide border transition-all cursor-pointer ${
                            active
                              ? isAfa
                                ? "bg-[#75AADB] text-black border-[#75AADB] shadow-lg"
                                : "bg-[#36b37e] text-black border-[#36b37e] shadow-lg"
                              : "bg-[#001229] text-white/75 border-white/10 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          <span className="opacity-70 mr-1">{isAfa ? "AFA" : "LFI"}</span>
                          {t.shortName}
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Tournament Detail */}
                  {selectedTournament && (
                    <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
                      {/* Standings Table */}
                      <div className="bg-[#001229] border border-white/10 rounded-3xl p-5 sm:p-6 shadow-xl overflow-hidden">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#36b37e] block mb-1">
                              {selectedTournament.program}
                            </span>
                            <h3 className="text-lg sm:text-xl font-black uppercase text-white">
                              {selectedTournament.shortName}
                            </h3>
                            {selectedTournament.champion && (
                              <p className="text-xs font-black text-amber-400 mt-1 flex items-center gap-1.5">
                                <Trophy size={14} /> Campeón {seasonYear}: {selectedTournament.champion}
                              </p>
                            )}
                          </div>
                          <a
                            href={selectedTournament.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#36b37e] text-white hover:text-black text-[11px] font-black uppercase tracking-wider transition-all"
                          >
                            <span>MyGol</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-white/10 text-[10px] uppercase tracking-wider text-white/50">
                                <th className="py-2.5 pr-2">#</th>
                                <th className="py-2.5 pr-3">Equipo</th>
                                <th className="py-2.5 px-2 text-center">PTS</th>
                                <th className="py-2.5 px-2 text-center">PJ</th>
                                <th className="py-2.5 px-2 text-center">G</th>
                                <th className="py-2.5 px-2 text-center">E</th>
                                <th className="py-2.5 px-2 text-center">P</th>
                                <th className="py-2.5 px-2 text-center hidden sm:table-cell">GF</th>
                                <th className="py-2.5 px-2 text-center hidden sm:table-cell">GC</th>
                                <th className="py-2.5 pl-2 text-center">DG</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                              {(selectedTournament.standings || []).map((row) => {
                                const isAndar = /\bandar\b/i.test(row.teamName);
                                return (
                                  <tr
                                    key={row.teamId}
                                    className={
                                      isAndar
                                        ? "bg-[#36b37e]/15 text-white font-black"
                                        : "hover:bg-white/[0.03] text-white/85"
                                    }
                                  >
                                    <td className="py-2.5 pr-2 font-black text-white/60">{row.pos}°</td>
                                    <td className="py-2.5 pr-3 font-bold">
                                      {row.teamName}
                                      {isAndar && (
                                        <span className="ml-2 text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-[#36b37e] text-black">
                                          Andar
                                        </span>
                                      )}
                                    </td>
                                    <td className="py-2.5 px-2 text-center font-black text-[#36b37e]">{row.pts}</td>
                                    <td className="py-2.5 px-2 text-center">{row.pj}</td>
                                    <td className="py-2.5 px-2 text-center">{row.pg}</td>
                                    <td className="py-2.5 px-2 text-center">{row.pe}</td>
                                    <td className="py-2.5 px-2 text-center">{row.pp}</td>
                                    <td className="py-2.5 px-2 text-center hidden sm:table-cell">{row.gf}</td>
                                    <td className="py-2.5 px-2 text-center hidden sm:table-cell">{row.gc}</td>
                                    <td className="py-2.5 pl-2 text-center font-bold">
                                      {row.dg > 0 ? `+${row.dg}` : row.dg}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Tournament Matches & Top Scorers */}
                      <div className="space-y-6">
                        {/* Recent Matches in Tournament */}
                        <div className="bg-[#001229] border border-white/10 rounded-3xl p-5 shadow-xl">
                          <h4 className="text-xs font-black uppercase tracking-widest text-[#36b37e] mb-4 flex items-center gap-2">
                            <Calendar size={15} />
                            <span>Últimos Partidos ({selectedTournament.finishedCount})</span>
                          </h4>
                          <div className="space-y-2.5">
                            {(selectedTournament.recentMatches || []).slice(0, 5).map((m) => (
                              <div
                                key={m.id}
                                className="bg-[#000B1A] border border-white/10 rounded-xl p-3 text-xs"
                              >
                                <div className="flex justify-between text-[10px] text-white/50 font-bold mb-1 uppercase">
                                  <span>{m.matchday}</span>
                                  <span>{formatShortDateAr(m.date)}</span>
                                </div>
                                <div className="flex items-center justify-between gap-2 font-black">
                                  <span className="flex-1 text-right truncate">{m.homeTeam}</span>
                                  <span className="px-2.5 py-1 rounded-lg bg-white/10 text-[#36b37e] shrink-0">
                                    {m.homeScore} - {m.visitorScore}
                                    {hasPenaltyShootout(m)
                                      ? ` (${m.homePenalties}-${m.visitorPenalties}p)`
                                      : ""}
                                  </span>
                                  <span className="flex-1 text-left truncate">{m.visitorTeam}</span>
                                </div>
                                {m.scorersSummary && (
                                  <p className="text-[10px] text-white/50 mt-1.5 text-center truncate">
                                    Goles: {m.scorersSummary}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Top Scorers of Tournament */}
                        {selectedTournament.topScorers && selectedTournament.topScorers.length > 0 && (
                          <div className="bg-[#001229] border border-white/10 rounded-3xl p-5 shadow-xl">
                            <h4 className="text-xs font-black uppercase tracking-widest text-amber-400 mb-4 flex items-center gap-2">
                              <Trophy size={15} />
                              <span>Goleadores del Torneo</span>
                            </h4>
                            <div className="space-y-2">
                              {selectedTournament.topScorers.slice(0, 5).map((s, idx) => (
                                <div
                                  key={`${s.playerId}-${idx}`}
                                  className="flex items-center justify-between gap-2 bg-[#000B1A] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs"
                                >
                                  <div className="min-w-0">
                                    <p className="font-black text-white uppercase truncate">
                                      {MEDALS[idx] || `${idx + 1}°`} {s.playerName}
                                    </p>
                                    <p className="text-[10px] text-white/55 uppercase truncate">{s.teamName}</p>
                                  </div>
                                  <span className="bg-[#36b37e] text-black font-black px-2.5 py-1 rounded-lg shrink-0">
                                    {s.goals}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: PARTIDOS (RECIENTES / PENDIENTES) */}
              {activeTab === "partidos" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex bg-[#001229] p-1 rounded-xl border border-white/10">
                      <button
                        type="button"
                        onClick={() => setMatchesMode("recent")}
                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer ${
                          matchesMode === "recent" ? "bg-[#36b37e] text-black" : "text-white/65 hover:text-white"
                        }`}
                      >
                        Finalizados ({totals?.finished || 0})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMatchesMode("pending")}
                        className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer ${
                          matchesMode === "pending" ? "bg-amber-400 text-black" : "text-white/65 hover:text-white"
                        }`}
                      >
                        Pendientes / Fixture ({totals?.pending || 0})
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: "all", label: "Todos" },
                        { id: "afa", label: "Superliga AFA" },
                        { id: "lfi", label: "Liga Inclusiva BA" },
                        { id: "andar", label: "Andar FC" },
                      ].map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setMatchesScope(s.id)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border cursor-pointer ${
                            matchesScope === s.id
                              ? "bg-white text-black border-white"
                              : "bg-white/5 text-white/70 border-white/10 hover:text-white"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {displayedMatches.length > 0 ? (
                      displayedMatches.map((m) => (
                        <a
                          key={m.id}
                          href={m.tournamentUrl || MYGOL_TOURNAMENTS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#001229] hover:bg-[#001a38] border border-white/10 hover:border-[#36b37e]/40 rounded-2xl p-4 transition-all flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider mb-3">
                            <span className="text-[#36b37e] truncate">
                              {m.shortTournamentName} • {m.matchday}
                            </span>
                            <span className="text-white/50 shrink-0">{formatMatchDateAr(m.date)}</span>
                          </div>
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="flex-1 text-right text-xs sm:text-sm font-black uppercase leading-tight">
                              {m.homeTeam}
                            </span>
                            {m.status === "finished" ? (
                              <div className="text-center shrink-0">
                                <span className="inline-block px-3 py-1.5 rounded-xl bg-white text-black font-black text-sm">
                                  {m.homeScore} - {m.visitorScore}
                                </span>
                                {hasPenaltyShootout(m) && (
                                  <span className="block text-[10px] font-black text-[#36b37e] mt-1">
                                    pen. {m.homePenalties}-{m.visitorPenalties}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="px-3 py-1.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 font-black text-xs uppercase shrink-0">
                                VS
                              </span>
                            )}
                            <span className="flex-1 text-left text-xs sm:text-sm font-black uppercase leading-tight">
                              {m.visitorTeam}
                            </span>
                          </div>
                          {m.scorersSummary && (
                            <p className="text-[11px] text-white/55 text-center border-t border-white/10 pt-2 mt-2 truncate">
                              ⚽ {m.scorersSummary}
                            </p>
                          )}
                        </a>
                      ))
                    ) : (
                      <div className="col-span-full bg-[#001229] border border-white/10 rounded-2xl p-8 text-center text-sm text-white/60">
                        No hay partidos cargados para este filtro.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: GOLEADORES */}
              {activeTab === "goleadores" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "global", label: "Ranking General" },
                      { id: "afa", label: "Superliga AFA" },
                      { id: "lfi", label: "Liga Inclusiva BA" },
                      { id: "andar", label: "Andar FC" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setScorerScope(s.id)}
                        className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider border cursor-pointer ${
                          scorerScope === s.id
                            ? "bg-[#36b37e] text-black border-[#36b37e]"
                            : "bg-white/5 text-white/70 border-white/10 hover:text-white"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#001229] border border-white/10 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-[10px] uppercase tracking-wider text-white/50 bg-black/20">
                            <th className="py-3.5 px-4">#</th>
                            <th className="py-3.5 px-4">Jugador/a</th>
                            <th className="py-3.5 px-4">Equipo</th>
                            <th className="py-3.5 px-4 hidden md:table-cell">Torneo</th>
                            <th className="py-3.5 px-4 text-center hidden sm:table-cell">Partidos</th>
                            <th className="py-3.5 px-4 text-center">Goles</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {displayedScorers.map((s, idx) => (
                            <tr
                              key={`${s.playerId}-${s.tournamentId}-${idx}`}
                              className="hover:bg-white/[0.03]"
                            >
                              <td className="py-3 px-4 font-black text-base">
                                {MEDALS[idx] || <span className="text-white/50 text-xs">{idx + 1}°</span>}
                              </td>
                              <td className="py-3 px-4 font-black uppercase text-white">{s.playerName}</td>
                              <td className="py-3 px-4 font-bold text-white/80">{s.teamName}</td>
                              <td className="py-3 px-4 text-white/60 hidden md:table-cell">
                                {s.program === "Superliga AFA Somos Todos" ? "AFA" : "LFI"} • {s.shortTournamentName}
                              </td>
                              <td className="py-3 px-4 text-center text-white/60 hidden sm:table-cell">
                                {s.matchesScored}
                              </td>
                              <td className="py-3 px-4 text-center">
                                <span className="inline-block bg-[#36b37e] text-black font-black px-3 py-1 rounded-lg">
                                  {s.goals}
                                  {s.penalties > 0 && (
                                    <span className="text-[10px] font-bold ml-1">({s.penalties}p)</span>
                                  )}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: CAMPAÑA ANDAR FC */}
              {activeTab === "andar" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(liveData.andarCampaigns || []).map((c) => (
                    <div
                      key={c.tournamentId}
                      className="bg-gradient-to-b from-[#002818] to-[#001229] border border-[#36b37e]/35 rounded-3xl p-6 shadow-xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#36b37e]">
                            {c.shortTournamentName}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#36b37e] text-black text-xs font-black">
                            {c.pos}° de {c.teamsCount}
                          </span>
                        </div>
                        <h3 className="text-xl font-black uppercase text-white mb-3">{c.teamName}</h3>

                        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                          <div className="bg-black/30 rounded-xl p-2.5 border border-white/10">
                            <span className="text-[10px] uppercase text-white/50 block">Puntos</span>
                            <span className="text-lg font-black text-[#36b37e]">{c.pts}</span>
                          </div>
                          <div className="bg-black/30 rounded-xl p-2.5 border border-white/10">
                            <span className="text-[10px] uppercase text-white/50 block">Record</span>
                            <span className="text-xs font-black text-white">
                              {c.pg}G {c.pe}E {c.pp}P
                            </span>
                          </div>
                          <div className="bg-black/30 rounded-xl p-2.5 border border-white/10">
                            <span className="text-[10px] uppercase text-white/50 block">Goles</span>
                            <span className="text-xs font-black text-white">
                              {c.gf}:{c.gc}
                            </span>
                          </div>
                        </div>

                        {c.topScorers && c.topScorers.length > 0 && (
                          <div className="mb-4 bg-black/20 rounded-xl p-3 border border-white/10">
                            <p className="text-[10px] font-black uppercase text-[#36b37e] mb-1.5">
                              Goleadores Andar FC
                            </p>
                            {c.topScorers.slice(0, 3).map((s, i) => (
                              <div key={i} className="flex justify-between text-xs py-0.5">
                                <span className="text-white/85 font-bold truncate pr-2">{s.playerName}</span>
                                <span className="text-[#36b37e] font-black shrink-0">{s.goals} goles</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {c.recentMatches && c.recentMatches.length > 0 && (
                          <div className="space-y-1.5 mb-4">
                            <p className="text-[10px] font-black uppercase text-white/50">Últimos partidos</p>
                            {c.recentMatches.slice(0, 3).map((m) => (
                              <div
                                key={m.id}
                                className="flex items-center justify-between text-[11px] bg-white/5 rounded-lg px-2.5 py-1.5 gap-2"
                              >
                                <span className="truncate flex-1 text-white/80">
                                  {m.homeTeam} vs {m.visitorTeam}
                                </span>
                                <span className="font-black text-[#36b37e] shrink-0">
                                  {m.homeScore}-{m.visitorScore}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 hover:bg-[#36b37e] text-white hover:text-black font-black text-xs uppercase tracking-wider transition-all"
                      >
                        <span>Ver Torneo en MyGol</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* FOOTER CTA / INSCRIBIR EQUIPO */}
      <section className="py-20 bg-gradient-to-b from-[#000B1A] to-[#00060F] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#36b37e]/15 border border-[#36b37e]/30 text-[#36b37e] flex items-center justify-center mx-auto mb-6">
            <Trophy size={26} />
          </div>

          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4">
            ¿Querés participar en los torneos oficiales?
          </h2>

          <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
            Inscribí a tu club, institución u organización a la Liga BA, Superliga AFA o sumate a la Escuelita Infantil directamente por WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_INSCRIPTION_TEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-[#25D366]/25 transition-all transform hover:scale-105"
            >
              <MessageCircle size={18} />
              <span>Inscribir Equipo vía WhatsApp</span>
            </a>

            <a
              href={WHATSAPP_INSCRIPTION_ESCUELA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 transition-all"
            >
              <Users size={18} />
              <span>Escuelita Infantil</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
