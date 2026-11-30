<?php

namespace Database\Factories;

use App\Models\Model;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Model>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = $this->faker->unique()->randomElement(['Frontend', 'Backend', 'Fullstack', 'Tutorial']);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'icon' => match ($name) {
                'Frontend' => 'fas fa-laptop-code',
                'Backend' => 'fas fa-server',
                'Fullstack' => 'fas fa-cubes',
                'Tutorial' => 'fas fa-graduation-cap',
                default => 'fas fa-folder',
            },
        ];
    }
}
