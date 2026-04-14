<?php

namespace App\Http\Controllers;

use App\Models\LearningPath;
use App\Models\ProgressRecord;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $path = LearningPath::query()
            ->where('is_active', true)
            ->with([
                'modules' => fn ($query) => $query
                    ->orderBy('sort_order')
                    ->with(['lessons' => fn ($lessonQuery) => $lessonQuery->orderBy('sort_order')]),
            ])
            ->firstOrFail();

        $lessons = $path->modules->flatMap->lessons->values();
        $progressRecords = ProgressRecord::query()
            ->where('user_id', $request->user()->id)
            ->whereIn('lesson_id', $lessons->pluck('id'))
            ->get()
            ->keyBy('lesson_id');

        $completedCount = $progressRecords->where('status', 'completed')->count();
        $progressPercent = $lessons->isEmpty()
            ? 0
            : (int) round(($completedCount / $lessons->count()) * 100);

        $nextLesson = $lessons->first(function ($lesson) use ($progressRecords) {
            return ! $progressRecords->has($lesson->id) || $progressRecords->get($lesson->id)?->status !== 'completed';
        }) ?? $lessons->first();

        return Inertia::render('Dashboard', [
            'learningPath' => [
                'name' => $path->name,
                'slug' => $path->slug,
                'description' => $path->description,
                'level' => $path->level,
            ],
            'modules' => $path->modules->map(fn ($module) => [
                'id' => $module->id,
                'title' => $module->title,
                'summary' => $module->summary,
                'sortOrder' => $module->sort_order,
                'estimatedMinutes' => $module->estimated_minutes,
                'lessons' => $module->lessons->map(fn ($lesson) => [
                    'id' => $lesson->id,
                    'title' => $lesson->title,
                    'objective' => $lesson->objective,
                    'toolFocus' => $lesson->tool_focus,
                    'sortOrder' => $lesson->sort_order,
                    'estimatedMinutes' => $lesson->estimated_minutes,
                    'status' => $progressRecords->get($lesson->id)?->status ?? 'not_started',
                ]),
            ]),
            'progress' => [
                'completedLessons' => $completedCount,
                'totalLessons' => $lessons->count(),
                'percent' => $progressPercent,
            ],
            'nextLesson' => $nextLesson ? [
                'id' => $nextLesson->id,
                'title' => $nextLesson->title,
                'objective' => $nextLesson->objective,
                'toolFocus' => $nextLesson->tool_focus,
                'estimatedMinutes' => $nextLesson->estimated_minutes,
            ] : null,
        ]);
    }
}
