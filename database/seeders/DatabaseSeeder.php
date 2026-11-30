<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        $categories = ['Frontend', 'Backend', 'Fullstack', 'Tutorial'];
        foreach ($categories as $catName) {
            Category::firstOrCreate(
                ['slug' => Str::slug($catName)],
                [
                    'name' => $catName,
                    'icon' => match ($catName) {
                        'Frontend' => 'fas fa-laptop-code',
                        'Backend' => 'fas fa-server',
                        'Fullstack' => 'fas fa-cubes',
                        'Tutorial' => 'fas fa-graduation-cap',
                        default => 'fas fa-folder',
                    },
                ]
            );
        }

        Project::factory(6)->create()->each(function ($project) {
            for ($i = 0; $i < 3; $i++) {
                ProjectImage::create([
                    'project_id' => $project->id,
                    'image_path' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
                    'is_primary' => ($i === 0),
                ]);
            }
        });
    }
}
