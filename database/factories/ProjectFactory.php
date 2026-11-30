<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * @var class-string<Project>
     */
    protected $model = Project::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'category_id' => (Category::query()->inRandomOrder()->first() ?? Category::factory()->create())->id,
            'title' => $this->faker->sentence(3),
            'description' => $this->faker->paragraph(4),
            'skills' => [
                ['name' => 'React.js', 'color' => 'bg-cyan-500/10 text-cyan-400'],
                ['name' => 'Tailwind CSS', 'color' => 'bg-blue-500/10 text-dodger-400'],
                ['name' => 'Laravel', 'color' => 'bg-red-500/10 text-red-400'],
            ],
            'github' => 'https://github.com',
            'codepen' => 'https://codepen.io',
            'live_demo' => 'https://example.com',
        ];
    }
}
