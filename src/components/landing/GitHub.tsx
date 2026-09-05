"use client";

import { githubConfig } from "@/config/Github";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

import Container from "@/components/common/Container";
import { GithubIcon } from "../svgs/GitHub";
import { Button } from "../ui/button";

const ActivityCalendar = dynamic(
    () => import('react-activity-calendar').then((mod) => mod.ActivityCalendar),
    { ssr: false },
);

type ContributionItem = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

type GitHubContributionResponse = {
    date: string;
    contributionCount: number;
    contributionLevel:
    | 'NONE'
    | 'FIRST_QUARTILE'
    | 'SECOND_QUARTILE'
    | 'THIRD_QUARTILE'
    | 'FOURTH_QUARTILE';
};

type GitHubEvent = {
    id: string;
    type: string;
    repo: { name: string; url: string };
    payload: any;
    created_at: string;
};

// Helper function to filter contributions to past year
function filterLastYear(contributions: ContributionItem[]): ContributionItem[] {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    return contributions.filter((item) => {
        const itemDate = new Date(item.date);
        return itemDate >= oneYearAgo;
    });
}

// Helper to compute contribution streaks
function calculateStreak(data: ContributionItem[]) {
    let longestStreak = 0;
    let tempStreak = 0;

    const sorted = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    for (let i = 0; i < sorted.length; i++) {
        if (sorted[i].count > 0) {
            tempStreak++;
            if (tempStreak > longestStreak) {
                longestStreak = tempStreak;
            }
        } else {
            tempStreak = 0;
        }
    }

    let current = 0;
    const reversed = [...sorted].reverse();
    
    let startIndex = reversed.findIndex(item => item.date === todayStr);
    if (startIndex === -1) {
        startIndex = reversed.findIndex(item => item.date === yesterdayStr);
    }
    
    if (startIndex !== -1) {
        for (let i = startIndex; i < reversed.length; i++) {
            if (reversed[i].count > 0) {
                current++;
            } else {
                break;
            }
        }
    }

    return { currentStreak: current, longestStreak };
}

// Relative time helper
function formatRelativeTime(dateStr: string) {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
        return `${diffMins || 1}m ago`;
    } else if (diffHours < 24) {
        return `${diffHours}h ago`;
    } else {
        return `${diffDays}d ago`;
    }
}

// Event formatter
function formatEvent(event: GitHubEvent) {
    const repoName = event.repo.name.replace(/^KuntalRathod\//, "");
    const timeStr = formatRelativeTime(event.created_at);

    switch (event.type) {
        case "PushEvent":
            const commitMsg = event.payload?.commits?.[0]?.message || "Pushed updates";
            return {
                icon: "💻",
                message: `Pushed to ${repoName}`,
                detail: commitMsg,
                time: timeStr,
            };
        case "CreateEvent":
            return {
                icon: "📁",
                message: `Created repository ${repoName}`,
                detail: event.payload?.description || "New project created",
                time: timeStr,
            };
        case "WatchEvent":
            return {
                icon: "⭐",
                message: `Starred ${repoName}`,
                detail: "Added to favorites",
                time: timeStr,
            };
        case "PullRequestEvent":
            return {
                icon: "🔀",
                message: `${event.payload?.action === "opened" ? "Opened" : "Closed"} PR in ${repoName}`,
                detail: event.payload?.pull_request?.title || "",
                time: timeStr,
            };
        case "IssuesEvent":
            return {
                icon: "❗",
                message: `${event.payload?.action === "opened" ? "Opened" : "Closed"} issue in ${repoName}`,
                detail: event.payload?.issue?.title || "",
                time: timeStr,
            };
        default:
            return {
                icon: "🚀",
                message: `Active on ${repoName}`,
                detail: "Activity updated",
                time: timeStr,
            };
    }
}

export default function Github() {
    const [contributions, setContributions] = useState<ContributionItem[]>([]);
    const [totalContributions, setTotalContributions] = useState<number>(0);
    const [streak, setStreak] = useState({ currentStreak: 0, longestStreak: 0 });
    const [events, setEvents] = useState<GitHubEvent[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const { theme } = useTheme();

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    useEffect(() => {
        async function fetchData() {
            try {
                setIsLoading(true);
                // Fetch contribution data
                const response = await fetch(
                    `${githubConfig.apiUrl}/${githubConfig.username}.json`,
                );
                const data: { contributions?: unknown[] } = await response.json();

                if (data?.contributions && Array.isArray(data.contributions)) {
                    const flattenedContributions = data.contributions.flat();

                    const contributionLevelMap = {
                        NONE: 0,
                        FIRST_QUARTILE: 1,
                        SECOND_QUARTILE: 2,
                        THIRD_QUARTILE: 3,
                        FOURTH_QUARTILE: 4,
                    };

                    const validContributions = flattenedContributions
                        .filter(
                            (item: unknown): item is GitHubContributionResponse =>
                                typeof item === 'object' &&
                                item !== null &&
                                'date' in item &&
                                'contributionCount' in item &&
                                'contributionLevel' in item,
                        )
                        .map((item: GitHubContributionResponse) => ({
                            date: String(item.date),
                            count: Number(item.contributionCount || 0),
                            level: (contributionLevelMap[
                                item.contributionLevel as keyof typeof contributionLevelMap
                            ] || 0) as ContributionItem['level'],
                        }));

                    if (validContributions.length > 0) {
                        const total = validContributions.reduce(
                            (sum, item) => sum + item.count,
                            0,
                        );
                        setTotalContributions(total);

                        const calculatedStreak = calculateStreak(validContributions);
                        setStreak(calculatedStreak);

                        const filteredContributions = filterLastYear(validContributions);
                        setContributions(filteredContributions);
                    } else {
                        setHasError(true);
                    }
                } else {
                    setHasError(true);
                }

                // Fetch recent events
                try {
                    const eventsRes = await fetch(
                        `https://api.github.com/users/${githubConfig.username}/events/public`
                    );
                    const eventsData = await eventsRes.json();
                    if (Array.isArray(eventsData)) {
                        setEvents(eventsData.slice(0, 3));
                    }
                } catch (eventsErr) {
                    console.error("Failed to fetch GitHub public events:", eventsErr);
                }

            } catch (err) {
                console.error('Failed to fetch GitHub contributions:', err);
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        }

        fetchData();
    }, []);

    // Active days ratio calculation
    const activeDays = contributions.filter(item => item.count > 0).length;
    const activePercentage = contributions.length > 0 
        ? Math.round((activeDays / contributions.length) * 100) 
        : 0;

    return (
        <Container className="mt-7 relative z-10 mx-auto max-w-3xl">
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative rounded-2xl border p-5 sm:p-8 bg-white/60 border-black/8 dark:bg-white/2 dark:border-white/8 transition-all duration-500 overflow-hidden"
                style={{
                    background: isHovered
                        ? (theme === 'dark' 
                            ? `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.08), rgba(255, 255, 255, 0.02))`
                            : `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.06), rgba(0, 0, 0, 0.01))`)
                        : undefined
                }}
            >
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="font-space-grotesk text-lg sm:text-xl text-foreground font-bold">
                                    {githubConfig.title}
                                </h2>
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.04] text-[10px] font-bold text-emerald-500 uppercase tracking-widest animate-pulse">
                                    Live
                                </span>
                            </div>
                            <p className="text-muted-foreground text-sm mt-0.5">
                                <b>{githubConfig.username}</b>&apos;s {githubConfig.subtitle}
                            </p>
                        </div>
                        {!isLoading && !hasError && (
                            <Button variant="outline" size="sm" className="h-9 gap-2 text-xs font-semibold rounded-xl border-border/80 hover:bg-black/5 dark:hover:bg-white/5" asChild>
                                <a href={`https://github.com/${githubConfig.username}`} target="_blank" rel="noopener noreferrer">
                                    <GithubIcon className="h-4 w-4" />
                                    Follow
                                </a>
                            </Button>
                        )}
                    </div>

                    {/* Content */}
                    {isLoading ? (
                        <div className="flex items-center justify-center py-16">
                            <div className="text-center">
                                <div className="border-primary mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"></div>
                                <p className="text-muted-foreground text-sm">
                                    {githubConfig.loadingState.description}
                                </p>
                            </div>
                        </div>
                    ) : hasError || contributions.length === 0 ? (
                        <div className="text-muted-foreground border-border rounded-xl border-2 border-dashed p-8 text-center">
                            <div className="bg-muted mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full">
                                <GithubIcon className="h-8 w-8" />
                            </div>
                            <p className="mb-2 font-medium">{githubConfig.errorState.title}</p>
                            <p className="mb-4 text-sm">
                                {githubConfig.errorState.description}
                            </p>
                            <Button variant="outline" asChild>
                                <Link
                                    href={`https://github.com/${githubConfig.username}`}
                                    className="inline-flex items-center gap-2"
                                >
                                    <GithubIcon className="h-4 w-4" />
                                    {githubConfig.errorState.buttonText}
                                </Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Streaks and Stats Cards */}
                            <div className="grid grid-cols-3 gap-3">
                                <div className="border border-black/[0.06] dark:border-white/[0.04] bg-black/[0.01] dark:bg-white/[0.01] rounded-xl p-3 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300">
                                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Total Year</span>
                                    <span className="text-base sm:text-2xl font-black text-foreground mt-1">
                                        {totalContributions.toLocaleString()}
                                    </span>
                                </div>
                                <div className="border border-black/[0.06] dark:border-white/[0.04] bg-black/[0.01] dark:bg-white/[0.01] rounded-xl p-3 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300">
                                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Streak</span>
                                    <span className="text-base sm:text-2xl font-black text-foreground mt-1 flex items-baseline gap-1">
                                        {streak.currentStreak}
                                        <span className="text-[10px] sm:text-xs font-normal text-muted-foreground">days</span>
                                    </span>
                                </div>
                                <div className="border border-black/[0.06] dark:border-white/[0.04] bg-black/[0.01] dark:bg-white/[0.01] rounded-xl p-3 flex flex-col justify-between hover:border-emerald-500/20 transition-all duration-300">
                                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Longest</span>
                                    <span className="text-base sm:text-2xl font-black text-foreground mt-1 flex items-baseline gap-1">
                                        {streak.longestStreak}
                                        <span className="text-[10px] sm:text-xs font-normal text-muted-foreground">days</span>
                                    </span>
                                </div>
                            </div>

                            {/* Calendar Grid Container */}
                            <div className="relative overflow-hidden bg-background/50 rounded-xl border border-dashed border-black/20 p-5 backdrop-blur-sm dark:border-white/10 hover:border-black/30 dark:hover:border-white/20 transition-colors">
                                <div className="w-full overflow-x-auto">
                                    <ActivityCalendar
                                        data={contributions}
                                        blockSize={10}
                                        blockMargin={4}
                                        fontSize={githubConfig.fontSize}
                                        colorScheme={theme === 'dark' ? 'dark' : 'light'}
                                        maxLevel={githubConfig.maxLevel}
                                        showTotalCount={false}
                                        showColorLegend={true}
                                        showMonthLabels={true}
                                        theme={githubConfig.theme}
                                        labels={{
                                            months: githubConfig.months,
                                            weekdays: githubConfig.weekdays,
                                            totalCount: githubConfig.totalCountLabel,
                                        }}
                                        style={{
                                            color: 'rgb(139, 148, 158)',
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Info & Live Event Feed */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6 border-t border-black/[0.06] dark:border-white/[0.06]">
                                {/* Left: Profile info summary */}
                                <div className="space-y-3">
                                    <h3 className="font-space-grotesk text-xs sm:text-sm font-semibold text-foreground flex items-center gap-2">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                        </span>
                                        Productivity Index
                                    </h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        Active on {activeDays} of the past {contributions.length} days ({activePercentage}%). All metrics are parsed in real-time. Hover over calendar cells to see commit volumes.
                                    </p>
                                    <div className="flex gap-2">
                                        <span className="text-[10px] text-zinc-400 bg-black/[0.03] dark:bg-white/[0.03] px-2 py-0.5 rounded-full border border-black/5 dark:border-white/5">
                                            Active Days: {activeDays}
                                        </span>
                                        <span className="text-[10px] text-zinc-400 bg-black/[0.03] dark:bg-white/[0.03] px-2 py-0.5 rounded-full border border-black/5 dark:border-white/5">
                                            Rate: {activePercentage}%
                                        </span>
                                    </div>
                                </div>

                                {/* Right: Live Activity feed */}
                                <div className="space-y-3">
                                    <h3 className="font-space-grotesk text-xs sm:text-sm font-semibold text-foreground flex items-center gap-2">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                        </span>
                                        Live Activity Feed
                                    </h3>
                                    <div className="space-y-2">
                                        {events.length > 0 ? (
                                            events.map((ev) => {
                                                const formatted = formatEvent(ev);
                                                return (
                                                    <div key={ev.id} className="flex gap-2.5 text-xs border border-black/[0.04] dark:border-white/[0.04] bg-black/[0.01] dark:bg-white/[0.01] p-2.5 rounded-xl hover:bg-black/[0.03] dark:hover:bg-white/[0.02] transition-colors group">
                                                        <span className="text-sm leading-none select-none transition-transform duration-300 group-hover:scale-110">{formatted.icon}</span>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex justify-between items-center">
                                                                <span className="font-semibold text-foreground truncate max-w-[70%]">{formatted.message}</span>
                                                                <span className="text-[10px] text-zinc-500 shrink-0">{formatted.time}</span>
                                                            </div>
                                                            <p className="text-[11px] text-muted-foreground truncate mt-0.5">{formatted.detail}</p>
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <div className="space-y-2">
                                                {[
                                                    { icon: "💻", message: "Push Event", detail: "Pushed updates to repository", time: "recently" },
                                                    { icon: "⭐", message: "Repository Starred", detail: "Starred a GitHub repository", time: "recently" }
                                                ].map((mock, idx) => (
                                                    <div key={idx} className="flex gap-2.5 text-xs border border-black/[0.04] dark:border-white/[0.04] bg-black/[0.01] dark:bg-white/[0.01] p-2.5 rounded-xl">
                                                        <span className="text-sm leading-none select-none">{mock.icon}</span>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex justify-between items-center">
                                                                <span className="font-semibold text-foreground">{mock.message}</span>
                                                                <span className="text-[10px] text-zinc-500 shrink-0">{mock.time}</span>
                                                            </div>
                                                            <p className="text-[11px] text-muted-foreground truncate mt-0.5">{mock.detail}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </Container>
    );
}