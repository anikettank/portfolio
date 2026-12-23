import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Github,
  Star,
  Flame,
  Code2,
  ExternalLink,
  RefreshCw,
  Lock,
  Globe,
} from 'lucide-react';
import { SOCIAL_CONFIG } from '../../config/socials';
import { LANGUAGES_AND_TECHNOLOGIES, PROJECTS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#2455F5',
  JavaScript: '#FFD84D',
  Python: '#55DDF5',
  HTML: '#FF7138',
  CSS: '#A78BFA',
  Java: '#FF7138',
  C: '#171923',
};

function computeStreaks(days: ContributionDay[]): {
  current: number;
  longest: number;
  total: number;
} {
  if (!days.length) return { current: 0, longest: 0, total: 0 };
  let total = 0;
  let longest = 0;
  let run = 0;

  for (const d of days) {
    total += d.count;
    if (d.count > 0) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 0;
    }
  }

  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      current += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return { current, longest, total };
}

export const GitHubSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const username = SOCIAL_CONFIG.githubUsername;
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiFailed, setApiFailed] = useState(false);

  const fetchGitHubData = async () => {
    setLoading(true);
    setApiFailed(false);

    try {
      const [userRes, reposRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
      ]);

      let anySuccess = false;

      if (userRes.status === 'fulfilled' && userRes.value.ok) {
        setProfile(await userRes.value.json());
        anySuccess = true;
      }

      if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
        setRepos(await reposRes.value.json());
        anySuccess = true;
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        const contribJson = await contribRes.value.json();
        if (Array.isArray(contribJson?.contributions)) {
          setContributions(contribJson.contributions);
          anySuccess = true;
        }
      }

      if (!anySuccess) setApiFailed(true);
    } catch {
      setApiFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  useEffect(() => {
    if (!sectionRef.current || contributions.length === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.gh-heatmap-cell', {
        scale: 0.4,
        duration: 0.45,
        stagger: { amount: 0.55, from: 'start' },
        ease: 'back.out(1.6)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.gh-heatmap-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [contributions.length]);

  const totalStars = repos.reduce((acc, r) => acc + r.stargazers_count, 0);
  const streakStats = computeStreaks(contributions);
  const recentDays = contributions.slice(-140);

  // Match public API repos by repoName to enrich the 5 configured projects
  const repoMap = new Map(repos.map((r) => [r.name.toLowerCase(), r]));

  return (
    <section id="github" ref={sectionRef} className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <SectionHeading
            eyebrow="04 / GitHub & Engineering"
            title="Code, repos &"
            highlight="stack overview."
            subtitle={`Live GitHub activity for @${username} alongside all five core project repositories (public & private).`}
            eyebrowColor="#FFD84D"
          />

          <a
            href={SOCIAL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-btn self-start sm:self-auto mb-12 md:mb-16 inline-flex items-center gap-2 rounded-2xl bg-[#171923] text-white px-5 py-3 text-sm font-bold"
          >
            <Github className="h-4 w-4" />
            @{username}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Architectural Hairline Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-2 border-[#171923] bg-white rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_#171923] mb-8">
          <div className="p-6 border-b-2 lg:border-b-0 border-r-2 border-[#171923]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171923]/60">
              Public Repos
            </span>
            <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#2455F5]">
              {loading ? '...' : profile ? profile.public_repos : '—'}
            </div>
          </div>

          <div className="p-6 border-b-2 lg:border-b-0 lg:border-r-2 border-[#171923] bg-[#FFFBEB]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171923]/60">
              Total Stars
            </span>
            <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#171923] flex items-center gap-2">
              {loading ? '...' : repos.length ? totalStars : '—'}
              <Star className="h-6 w-6 text-[#FF7138] fill-[#FFD84D]" />
            </div>
          </div>

          <div className="p-6 border-r-2 border-[#171923] bg-[#EEF3FF]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171923]/60">
              Current Streak
            </span>
            <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#171923] flex items-center gap-2">
              {loading
                ? '...'
                : contributions.length
                ? `${streakStats.current}d`
                : '—'}
              <Flame className="h-6 w-6 text-[#FF7138]" />
            </div>
          </div>

          <div className="p-6 bg-[#ECFBFE]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171923]/60">
              Yearly Contribs
            </span>
            <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#171923]">
              {loading ? '...' : contributions.length ? streakStats.total : '—'}
            </div>
          </div>
        </div>

        {/* Contribution Heatmap + Languages & Technologies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Contribution Heatmap */}
          <div className="lg:col-span-6 brutal-card rounded-3xl bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-extrabold text-[#171923]">
                  Contribution Activity
                </h3>
                {contributions.length > 0 && (
                  <span className="font-mono text-xs font-bold text-[#2455F5]">
                    Longest streak: {streakStats.longest}d
                  </span>
                )}
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-10 text-xs font-mono font-bold text-[#171923]/60">
                  <RefreshCw className="h-4 w-4 animate-spin mr-2 text-[#2455F5]" />
                  Loading contribution graph...
                </div>
              ) : recentDays.length > 0 ? (
                <div className="overflow-x-auto pb-2">
                  <div className="gh-heatmap-grid grid grid-flow-col grid-rows-7 gap-1.5 min-w-[400px]">
                    {recentDays.map((day) => {
                      const levelColors = [
                        '#F4F5F7',
                        '#BAE6FD',
                        '#55DDF5',
                        '#2455F5',
                        '#171923',
                      ];
                      return (
                        <div
                          key={day.date}
                          title={`${day.date}: ${day.count} contributions`}
                          className="gh-heatmap-cell h-3.5 w-3.5 rounded-[4px] border border-[#171923]/20"
                          style={{ backgroundColor: levelColors[day.level] || '#F4F5F7' }}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-[#171923]/25 bg-[#F4F5F7] p-6 text-center space-y-3">
                  <p className="text-sm font-medium text-[#171923]/75">
                    {apiFailed
                      ? 'GitHub contribution feed is temporarily unavailable.'
                      : 'Contribution graph data unavailable right now.'}
                  </p>
                  <button
                    type="button"
                    onClick={fetchGitHubData}
                    className="brutal-btn inline-flex items-center gap-1.5 rounded-xl bg-[#FFD84D] px-4 py-1.5 text-xs font-bold text-[#171923]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry
                  </button>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#171923]/10 flex items-center justify-between text-xs font-mono text-[#171923]/65">
              <span>Last 20 weeks</span>
              <div className="flex items-center gap-1">
                <span>Less</span>
                {['#F4F5F7', '#BAE6FD', '#55DDF5', '#2455F5', '#171923'].map((c) => (
                  <span
                    key={c}
                    className="h-3 w-3 rounded-[3px] border border-[#171923]/20"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Languages & Technologies (replaces misleading 100% chart) */}
          <div className="lg:col-span-6 brutal-card rounded-3xl bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-5 w-5 text-[#FF7138]" />
              <h3 className="font-display text-xl font-extrabold text-[#171923]">
                Languages &amp; Technologies
              </h3>
            </div>

            <div className="space-y-4">
              {LANGUAGES_AND_TECHNOLOGIES.map((group) => (
                <div key={group.group}>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#171923]"
                      style={{ backgroundColor: group.accent }}
                    />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#171923]/70">
                      {group.group}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border-2 border-[#171923] bg-[#F4F5F7] px-3 py-1 text-xs font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923] hover:bg-[#FFD84D] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 5 Project Repositories (Public & Private) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-2xl font-extrabold text-[#171923]">
              Project Repositories (All 5 Projects)
            </h3>
            <span className="font-mono text-xs font-bold text-[#171923]/65">
              Public &amp; Private
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((project) => {
              const liveRepo = repoMap.get(project.repoName.toLowerCase());
              const lang = liveRepo?.language || project.primaryLanguage;

              return (
                <div
                  key={project.id}
                  className="brutal-card rounded-2xl bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] font-bold text-[#2455F5]">
                          {project.repoName}
                        </span>
                        <h4 className="font-display text-lg font-extrabold text-[#171923]">
                          {project.title}
                        </h4>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border border-[#171923] px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                          project.repoVisibility === 'Public'
                            ? 'bg-[#ECFBFE] text-[#171923]'
                            : 'bg-[#FFF4EE] text-[#171923]'
                        }`}
                      >
                        {project.repoVisibility === 'Public' ? (
                          <Globe className="h-3 w-3 text-[#2455F5]" />
                        ) : (
                          <Lock className="h-3 w-3 text-[#FF7138]" />
                        )}
                        {project.repoVisibility}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-[#171923]/75 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#171923]/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 text-xs font-mono font-bold text-[#171923]/75">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-[#171923]"
                          style={{
                            backgroundColor: LANGUAGE_COLORS[lang] || '#A78BFA',
                          }}
                        />
                        {lang}
                      </span>
                      {liveRepo && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" />
                          {liveRepo.stargazers_count}
                        </span>
                      )}
                    </div>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#2455F5] hover:underline"
                      >
                        Repo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] font-bold text-[#171923]/55">
                        Private Repo
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
