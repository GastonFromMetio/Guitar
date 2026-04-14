<?php

namespace Database\Seeders;

use App\Models\LearningModule;
use App\Models\LearningPath;
use App\Models\Lesson;
use Illuminate\Database\Seeder;

class BeginnerJourneySeeder extends Seeder
{
    public function run(): void
    {
        $path = LearningPath::updateOrCreate(
            ['slug' => 'beginner-from-zero'],
            [
                'name' => 'Apprendre la guitare depuis zéro',
                'description' => 'Un parcours progressif pour découvrir la guitare sans aucune base musicale.',
                'level' => 'beginner',
                'is_active' => true,
            ],
        );

        $modules = [
            [
                'slug' => 'discover-the-instrument',
                'title' => 'Découvrir l’instrument',
                'summary' => 'Comprendre la guitare, son vocabulaire et la bonne posture de départ.',
                'estimated_minutes' => 20,
                'lessons' => [
                    [
                        'slug' => 'parts-of-the-guitar',
                        'title' => 'Les parties de la guitare',
                        'objective' => 'Identifier les éléments principaux de l’instrument.',
                        'content' => 'Apprendre le nom des cordes, du manche, des frettes et de la caisse.',
                        'tool_focus' => 'visual-guide',
                        'estimated_minutes' => 5,
                    ],
                    [
                        'slug' => 'holding-the-guitar',
                        'title' => 'Bien tenir la guitare',
                        'objective' => 'Installer une posture stable et confortable.',
                        'content' => 'Trouver une position naturelle pour les mains, les épaules et le dos.',
                        'tool_focus' => 'posture-check',
                        'estimated_minutes' => 5,
                    ],
                ],
            ],
            [
                'slug' => 'first-sounds',
                'title' => 'Faire sortir les premiers sons',
                'summary' => 'Accorder l’instrument et jouer les premières cordes propres.',
                'estimated_minutes' => 30,
                'lessons' => [
                    [
                        'slug' => 'tuning-the-guitar',
                        'title' => 'Accorder la guitare',
                        'objective' => 'Comprendre le principe de l’accordage standard.',
                        'content' => 'Utiliser l’accordeur pour obtenir un son propre sur chaque corde.',
                        'tool_focus' => 'tuner',
                        'estimated_minutes' => 10,
                    ],
                    [
                        'slug' => 'open-strings',
                        'title' => 'Jouer les cordes à vide',
                        'objective' => 'Jouer chaque corde proprement sans frettes.',
                        'content' => 'Faire sonner les cordes séparément puis ensemble avec un rythme lent.',
                        'tool_focus' => 'metronome',
                        'estimated_minutes' => 10,
                    ],
                ],
            ],
            [
                'slug' => 'first-chords',
                'title' => 'Les premiers accords',
                'summary' => 'Construire les gestes de base pour jouer de vrais accords simples.',
                'estimated_minutes' => 35,
                'lessons' => [
                    [
                        'slug' => 'em-chord',
                        'title' => 'Accord Em',
                        'objective' => 'Placer les doigts pour faire sonner Em.',
                        'content' => 'Apprendre le premier accord facile à mémoriser.',
                        'tool_focus' => 'chord-diagram',
                        'estimated_minutes' => 10,
                    ],
                    [
                        'slug' => 'am-chord',
                        'title' => 'Accord Am',
                        'objective' => 'Placer les doigts pour faire sonner Am.',
                        'content' => 'Ajouter un deuxième accord de base et répéter le mouvement.',
                        'tool_focus' => 'chord-diagram',
                        'estimated_minutes' => 10,
                    ],
                    [
                        'slug' => 'cord-change',
                        'title' => 'Changer d’accords',
                        'objective' => 'Enchaîner deux accords sans perdre le rythme.',
                        'content' => 'Travailler le passage lent puis accélérer progressivement.',
                        'tool_focus' => 'practice-loop',
                        'estimated_minutes' => 15,
                    ],
                ],
            ],
        ];

        foreach ($modules as $moduleOrder => $moduleData) {
            $module = LearningModule::updateOrCreate(
                [
                    'learning_path_id' => $path->id,
                    'slug' => $moduleData['slug'],
                ],
                [
                    'title' => $moduleData['title'],
                    'summary' => $moduleData['summary'],
                    'sort_order' => $moduleOrder + 1,
                    'estimated_minutes' => $moduleData['estimated_minutes'],
                ],
            );

            foreach ($moduleData['lessons'] as $lessonOrder => $lessonData) {
                Lesson::updateOrCreate(
                    [
                        'learning_module_id' => $module->id,
                        'slug' => $lessonData['slug'],
                    ],
                    [
                        'title' => $lessonData['title'],
                        'objective' => $lessonData['objective'],
                        'content' => $lessonData['content'],
                        'tool_focus' => $lessonData['tool_focus'],
                        'sort_order' => $lessonOrder + 1,
                        'estimated_minutes' => $lessonData['estimated_minutes'],
                    ],
                );
            }
        }
    }
}
