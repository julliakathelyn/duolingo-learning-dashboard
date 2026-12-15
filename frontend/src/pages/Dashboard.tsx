
import { useEffect, useState } from "react";
import { XpChart } from "../components/dashboard/XpChart";
import { fetchApi } from "../services/api";
import { StatValue } from "../components/dashboard/StatValue";
import type { MetricState } from "../types/MetricState";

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
    const [totalXp, setTotalXp] = useState<MetricState<number>>({
        value: null,
        error: null,
        loading: true,
    });

    const [studyDays, setStudyDays] = useState<MetricState<number>>({
        value: null,
        error: null,
        loading: true,
    });

    const [totalStudyTime, setTotalStudyTime] = useState<MetricState<number>>({
        value: null,
        error: null,
        loading: true,
    });

    const [totalSessions, setTotalSessions] = useState<MetricState<number>>({
        value: null,
        error: null,
        loading: true,
    });


    const [bestXpDay, setBestXpDay] = useState<
        MetricState<{ xp: number; date: number }>
    >({
        value: null,
        error: null,
        loading: true,
    });

    const totalHours =
        totalStudyTime.value !== null
            ? Math.floor(totalStudyTime.value / 3600)
            : null;

    const totalMinutes =
        totalStudyTime.value !== null
            ? Math.floor((totalStudyTime.value % 3600) / 60)
            : null;


    useEffect(() => {
        fetchApi<number>("/stats/total-xp")
            .then((data) => {
                setTotalXp({
                    value: data,
                    error: null,
                    loading: false,
                });
            })
            .catch((error) => {
                console.error("Erro ao buscar XP total:", error);

                setTotalXp({
                    value: null,
                    error: error instanceof Error
                        ? error.message
                        : "Erro ao carregar XP total.",
                    loading: false,
                });
            });

        fetchApi<number>("/stats/study-days")
            .then((data) => {
                setStudyDays({
                    value: data,
                    error: null,
                    loading: false,
                });
            })
            .catch((error) => {
                console.error("Erro ao buscar dias estudados:", error);

                setStudyDays({
                    value: null,
                    error: error instanceof Error
                        ? error.message
                        : "Erro ao carregar dias estudados.",
                    loading: false,
                });
            });

        fetchApi<number>("/stats/total-study-time")
            .then((data) => {
                setTotalStudyTime({
                    value: data,
                    error: null,
                    loading: false,
                });
            })
            .catch((error) => {
                console.error("Erro ao buscar tempo total:", error);

                setTotalStudyTime({
                    value: null,
                    error: error instanceof Error
                        ? error.message
                        : "Erro ao carregar tempo de estudo.",
                    loading: false,
                });
            });

        fetchApi<number>("/stats/total-sessions")
            .then((data) => {
                setTotalSessions({
                    value: data,
                    error: null,
                    loading: false,
                });
            })
            .catch((error) => {
                console.error("Erro ao buscar sessões:", error);

                setTotalSessions({
                    value: null,
                    error: error instanceof Error
                        ? error.message
                        : "Erro ao carregar sessões.",
                    loading: false,
                });
            });

        fetchApi<{ xp: number; date: number }>("/stats/best-xp-day")
            .then((data) => {
                setBestXpDay({
                    value: data,
                    error: null,
                    loading: false,
                });
            })
            .catch((error) => {
                console.error("Erro ao buscar melhor dia:", error);

                setBestXpDay({
                    value: null,
                    error: error instanceof Error
                        ? error.message
                        : "Erro ao carregar recorde de XP.",
                    loading: false,
                });
            });
    }, []);

    const bestXpDate =
        bestXpDay.error
            ? "Indisponível"
            : bestXpDay.value !== null
                ? new Date(bestXpDay.value.date * 1000).toLocaleDateString("pt-BR")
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
                                value={totalXp.value}
                                error={totalXp.error}
                                loading={totalXp.loading}
                                formatter={(value) => value.toLocaleString("pt-BR")}
                            />
                        ) : stat.title === "Dias estudados" ? (
                            <StatValue
                                value={studyDays.value}
                                error={studyDays.error}
                                loading={studyDays.loading}
                                formatter={(value) => value.toLocaleString("pt-BR")}
                            />
                        ) : stat.title === "Tempo de estudo" ? (
                            <StatValue
                                value={
                                    totalHours !== null && totalMinutes !== null
                                        ? `${totalHours}h ${totalMinutes}min`
                                        : null
                                }
                                error={totalStudyTime.error}
                                loading={totalStudyTime.loading}
                            />
                        ) : stat.title === "Sessões de estudo" ? (
                            <StatValue
                                value={totalSessions.value}
                                error={totalSessions.error}
                                loading={totalSessions.loading}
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
                                bestXpDay.value !== null
                                    ? `${bestXpDay.value.xp.toLocaleString("pt-BR")} XP`
                                    : null
                            }
                            error={bestXpDay.error}
                            loading={bestXpDay.loading}
                        />
                    }
                    description={`Recorde alcançado em ${bestXpDate}`}
                    icon={Trophy}
                />
            </div>
        </main>
    );
}
