import { Head, Link } from '@inertiajs/react';

const steps = [
    'Découvrir la guitare',
    'Accorder l’instrument',
    'Jouer les premiers accords',
    'Enchaîner et pratiquer',
];

const features = [
    {
        title: 'Parcours ultra guidé',
        text: 'Une leçon à la fois, avec un objectif unique et un exercice immédiat.',
    },
    {
        title: 'Outils de base intégrés',
        text: 'Accordeur, métronome, diagrammes d’accords et suivi de progression.',
    },
    {
        title: 'Pensé pour débuter de zéro',
        text: 'Aucune base en musique requise, le produit part du tout premier geste.',
    },
];

export default function Welcome({ canLogin, canRegister }) {
    return (
        <>
            <Head title="Apprendre la guitare" />

            <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.20),_transparent_30%),linear-gradient(180deg,_#1a120d_0%,_#0d0a08_55%,_#060504_100%)] text-stone-100">
                <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
                    <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/80">
                                Guitare depuis zéro
                            </p>
                            <h1 className="mt-2 text-lg font-semibold text-white">
                                Cahier des charges vivant
                            </h1>
                        </div>

                        <div className="flex items-center gap-3">
                            {canLogin && (
                                <Link
                                    href={route('login')}
                                    className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-stone-200 transition hover:border-amber-300/40 hover:text-white"
                                >
                                    Se connecter
                                </Link>
                            )}
                            {canRegister && (
                                <Link
                                    href={route('register')}
                                    className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-amber-200"
                                >
                                    Créer un compte
                                </Link>
                            )}
                        </div>
                    </header>

                    <main className="flex flex-1 items-center py-12 lg:py-20">
                        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                            <section>
                                <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-300/70">
                                    Apprentissage de la guitare
                                </p>
                                <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
                                    Apprendre la guitare depuis zéro, sans noyer le débutant.
                                </h2>
                                <p className="mt-6 max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
                                    L’objectif de ce projet est de construire un tuteur numérique simple et progressif.
                                    Il doit guider chaque étape, du premier contact avec l’instrument jusqu’aux premiers accords.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    <Link
                                        href={route('dashboard')}
                                        className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-200"
                                    >
                                        Ouvrir le dashboard
                                    </Link>
                                </div>

                                <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                                    {steps.map((step, index) => (
                                        <div
                                            key={step}
                                            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                                        >
                                            <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                                                {String(index + 1).padStart(2, '0')}
                                            </p>
                                            <p className="mt-2 text-sm font-medium text-white">
                                                {step}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <aside className="rounded-[2rem] border border-white/10 bg-stone-950/80 p-6 shadow-2xl shadow-black/30">
                                <div className="rounded-[1.5rem] border border-amber-300/20 bg-gradient-to-br from-amber-300/15 via-transparent to-transparent p-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/70">
                                        Premier MVP
                                    </p>
                                    <h3 className="mt-3 text-2xl font-semibold text-white">
                                        Une première version qui sert vraiment à apprendre.
                                    </h3>
                                    <p className="mt-4 text-sm leading-7 text-stone-300">
                                        Le scope de départ reste volontairement serré: parcours débutant,
                                        progression visible, outils de base, et un contenu pensé pour pratiquer un peu chaque jour.
                                    </p>
                                </div>

                                <div className="mt-6 space-y-3">
                                    {features.map((feature) => (
                                        <div
                                            key={feature.title}
                                            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                                        >
                                            <h4 className="text-sm font-semibold text-white">
                                                {feature.title}
                                            </h4>
                                            <p className="mt-2 text-sm leading-6 text-stone-400">
                                                {feature.text}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </aside>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}
