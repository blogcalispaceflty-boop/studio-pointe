<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_neighborhood_route_returns_successful_spa_response(): void
    {
        $response = $this->get('/neighborhood');

        $response->assertStatus(200);
        $response->assertViewIs('app');
    }
}
