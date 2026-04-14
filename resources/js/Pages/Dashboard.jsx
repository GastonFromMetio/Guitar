import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

function ProgressBar({ value }) {
    return (
        <div className="h-2 overflow-hidden rounded-full bg-stone-800/80">
            <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400"
                style={{ width: `${Math.min(value, 100)}%` }}
            />
        </div>
    );
}

export default function Dashboard({ learningPath, modules, progress, nextLesson }) {
    const remainingLessons = Math.max(progress.totalLessons - progress.completedLessons, 0);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-stone-100">
                    Mon parcours guitare
                </h2>
            }
        >
            <Head title="Mon parcours" />

            <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_35%),linear-gradient(180deg,_#17120d_0%,_#0d0a08_55%,_#090705_100%)] py-8 text-stone-100">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
                    <section className="overflow-hidden rounded-3xl border border-white/10 bg-stone-950/85 shadow-2xl shadow-black/30 ring-1 ring-amber-900/20">
                        <div className="grid gap-8 p-6 lg:grid-cols-[1.3fr_0.9fr] lg:p-10">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/80">
                                    Phase 1 · Débutant complet
                                </p>
                                <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                                    {learningPath.name}
                                </h1>
                                <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
                                    {learningPath.description}
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                                            Niveau
                                        </p>
                                        <p className="mt-1 text-sm font-medium text-white">
                                            {learningPath.level}
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                                            Leçons terminées
                                        </p>
                                        <p className="mt-1 text-sm font-medium text-white">
                                            {progress.completedLessons} / {progress.totalLessons}
                                        </p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                                        <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
                                            Temps restant
                                        </p>
                                        <p className="mt-1 text-sm font-medium text-white">
                                            {remainingLessons} leçons à parcourir
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <aside className="rounded-3xl border border-amber-400/20 bg-gradient-to-b from-amber-300/15 to-transparent p-5">
                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/70">
                                    Prochain objectif
                                </p>
                                <h2 className="mt-3 text-2xl font-semibold text-white">
                                    {nextLesson?.title ?? 'Aucune leçon disponible'}
                                </h2>
                                <p className="mt-3 text-sm leading-6 text-stone-300">
                                    {nextLesson?.objective ?? 'Le parcours est prêt à être complété par de nouveaux modules.'}
                                </p>
                                <div className="mt-6 space-y-3 text-sm">
                                    <div className="rounded-2xl bg-black/20 px-4 py-3">
                                        <span className="text-stone-400">Focus outil</span>
                                        <p className="mt-1 font-medium text-white">
                                            {nextLesson?.toolFocus ?? 'À définir'}
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-black/20 px-4 py-3">
                                        <span className="text-stone-400">Durée estimée</span>
                                        <p className="mt-1 font-medium text-white">
                                            {nextLesson?.estimatedMinutes ?? 0} minutes
                                        </p>
                                    </div>
                                </div>
                            </aside>
                        </div>

                        <div className="border-t border-white/10 px-6 py-5 lg:px-10">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Progression globale
                                    </p>
                                    <p className="text-xs text-stone-400">
                                        {progress.percent}% du parcours complété
                                    </p>
                                </div>
                                <span className="text-sm font-semibold text-amber-200">
                                    {progress.completedLessons} leçons validées
                                </span>
                            </div>
                            <div className="mt-3">
                                <ProgressBar value={progress.percent} />
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 backdrop-blur">
                            <h3 className="text-lg font-semibold text-white">
                                Actions rapides
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-stone-300">
                                Les outils de base sont toujours à portée de main pour garder la pratique courte et fluide.
                            </p>

                            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                {[
                                    ['Accorder', 'Ouvrir l’accordeur', 'tuner'],
                                    ['Tempo', 'Lancer le métronome', 'metronome'],
                                    ['Posture', 'Revoir la tenue', 'setup'],
                                    ['Rythme', 'Entraîner un changement', 'practice'],
                                ].map(([label, description, accent]) => (
                                    <div
                                        key={label}
                                        className={`rounded-2xl border px-4 py-4 ${
                                            accent === 'tuner'
                                                ? 'border-amber-300/30 bg-amber-300/10'
                                                : 'border-white/10 bg-black/20'
                                        }`}
                                    >
                                        <p className="text-sm font-medium text-white">{label}</p>
                                        <p className="mt-1 text-xs leading-5 text-stone-400">
                                            {description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 backdrop-blur">
                            <h3 className="text-lg font-semibold text-white">
                                Modules du parcours
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-stone-300">
                                Le contenu est organisé pour aller du geste de base aux premiers accords.
                            </p>

                            <div className="mt-5 space-y-4">
                                {modules.map((module) => (
                                    <article
                                        key={module.id}
                                        className="rounded-2xl border border-white/10 bg-stone-950/60 p-4"
                                    >
                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                            <div>
                                                <p className="text-xs uppercase tracking-[0.22em] text-stone-500">
                                                    Module {module.sortOrder}
                                                </p>
                                                <h4 className="mt-1 text-base font-semibold text-white">
                                                    {module.title}
                                                </h4>
                                                <p className="mt-1 text-sm leading-6 text-stone-400">
                                                    {module.summary}
                                                </p>
                                            </div>
                                            <div className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-100">
                                                {module.estimatedMinutes} min
                                            </div>
                                        </div>

                                        <div className="mt-4 space-y-2">
                                            {module.lessons.map((lesson) => (
                                                <div
                                                    key={lesson.id}
                                                    className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2"
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium text-white">
                                                            {lesson.title}
                                                        </p>
                                                        <p className="text-xs text-stone-400">
                                                            {lesson.objective}
                                                        </p>
                                                    </div>
                                                    <span className="rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-stone-300">
                                                        {lesson.status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
