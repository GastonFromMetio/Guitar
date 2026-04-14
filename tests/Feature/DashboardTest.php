<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\BeginnerJourneySeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_users_can_view_the_beginner_dashboard(): void
    {
        $this->seed(BeginnerJourneySeeder::class);

        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->actingAs($user)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Dashboard')
                ->where('learningPath.name', 'Apprendre la guitare depuis zéro')
                ->where('progress.totalLessons', 7)
                ->where('progress.completedLessons', 0)
                ->where('nextLesson.title', 'Les parties de la guitare')
            );
    }
}
