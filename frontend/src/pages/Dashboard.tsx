
import { useEffect, useState } from "react";
import { XpChart } from "../components/dashboard/XpChart";
import { fetchApi } from "../services/api";
import { StatValue } from "../components/dashboard/StatValue";

import {
    Zap,
    Flame,
    CalendarCheck,
    Clock,
    Trophy,
} from "lucide-react";

import { StatCard } from "../components/dashboard/StatCard";
import { dashboardStats } from "../data/mockData";

const icons = {
    Zap,
    Flame,
    CalendarCheck,
    Clock,
    Trophy,
};

export function Dashboard() {
    const [totalXp, setTotalXp] = useState<number | null>(null);
    const [totalXpError, setTotalXpError] = useState<string | null>(null);

    const [studyDays, setStudyDays] = useState<number | null>(null);
    const [studyDaysError, setStudyDaysError] = useState<string | null>(null);

    const [totalStudyTime, setTotalStudyTime] = useState<number | null>(null);
    const [totalStudyTimeError, setTotalStudyTimeError] = useState<string | null>(null);

    const [totalSessions, setTotalSessions] = useState<number | null>(null);
    const [totalSessionsError, setTotalSessionsError] = useState<string | null>(null);

    const [bestXpDay, setBestXpDay] = useState<{
        xp: number;
        date: number;
    } | null>(null);
    const [bestXpDayError, setBestXpDayError] = useState<string | null>(null);

    const totalHours =
        totalStudyTime !== null
            ? Math.floor(totalStudyTime / 3600)
            : null;

    const totalMinutes =
        totalStudyTime !== null
            ? Math.floor((totalStudyTime % 3600) / 60)
            : null;


    useEffect(() => {
        fetchApi<number>("/stats/total-xp")
            .then(setTotalXp)
            .catch((error) => {
                console.error("Erro ao buscar XP total:", error);
                setTotalXpError(error instanceof Error ? error.message : "Erro ao carregar XP total.");
            });

        fetchApi<number>("/stats/study-days")
            .then(setStudyDays)
            .catch((error) => {
                console.error("Erro ao buscar dias estudados:", error);
                setStudyDaysError(error instanceof Error ? error.message : "Erro ao carregar dias estudados.");
            });

        fetchApi<number>("/stats/total-study-time")
            .then(setTotalStudyTime)
            .catch((error) => {
                console.error("Erro ao buscar tempo total:", error);
                setTotalStudyTimeError(error instanceof Error ? error.message : "Erro ao carregar tempo de estudo.");
            });

        fetchApi<number>("/stats/total-sessions")
            .then(setTotalSessions)
            .catch((error) => {
                console.error("Erro ao buscar sessões:", error);
                setTotalSessionsError(error instanceof Error ? error.message : "Erro ao carregar sessões.");
            });

        fetchApi<{ xp: number; date: number }>("/stats/best-xp-day")
            .then(setBestXpDay)
            .catch((error) => {
                console.error("Erro ao buscar melhor dia:", error);
                setBestXpDayError(error instanceof Error ? error.message : "Erro ao carregar recorde de XP.");
            });
    }, []);

    const bestXpDate =
        bestXpDayError
            ? "Indisponível"
            : bestXpDay !== null
                ? new Date(bestXpDay.date * 1000).toLocaleDateString("pt-BR")
                : "Carregando...";

    return (
        <main className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-extrabold text-gray-800">
                    Seu aprendizado em números
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Confira os principais indicadores da sua jornada.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {dashboardStats.map((stat) => {
                    const Icon = icons[stat.iconName as keyof typeof icons];


                    const value =
                        stat.title === "XP total" ? (
                            <StatValue
                                value={totalXp}
                                error={totalXpError}
                                formatter={(value) => value.toLocaleString("pt-BR")}
                            />
                        ) : stat.title === "Dias estudados" ? (
                            <StatValue
                                value={studyDays}
                                error={studyDaysError}
                                formatter={(value) => value.toLocaleString("pt-BR")}
                            />
                        ) : stat.title === "Tempo de estudo" ? (
                            <StatValue
                                value={
                                    totalHours !== null && totalMinutes !== null
                                        ? `${totalHours}h ${totalMinutes}min`
                                        : null
                                }
                                error={totalStudyTimeError}
                            />
                        ) : stat.title === "Sessões de estudo" ? (
                            <StatValue
                                value={totalSessions}
                                error={totalSessionsError}
                                formatter={(value) => value.toLocaleString("pt-BR")}
                            />
                        ) : (
                            stat.value
                        );


                    return (
                        <StatCard
                            key={stat.title}
                            title={stat.title}
                            value={value}
                            description={stat.description}
                            icon={Icon}
                        />
                    );
                })}
            </div>

            <XpChart />

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Recorde de XP"
                    value={
                        <StatValue
                            value={
                                bestXpDay !== null
                                    ? `${bestXpDay.xp.toLocaleString("pt-BR")} XP`
                                    : null
                            }
                            error={bestXpDayError}
                        />
                    }
                    description={`Recorde alcançado em ${bestXpDate}`}
                    icon={Trophy}
                />
            </div>
        </main>
    );
}
