<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Http;

class SetupNeighborhood extends Command
{
    protected $signature = 'neighborhood:setup';

    protected $description =
        'Generate StudioPointe Apartments neighborhood coordinates';

    private const ADDRESSES = [
        'home' => '38257 12th Street East, Palmdale, CA 93550',

        // Parks
        'courson' => '38226 10th St E, Palmdale, CA 93550',
        'poncitlan' => '38315 9th St E, Palmdale, CA 93550',
        'desert' => '39117 3rd St E, Palmdale, CA 93550',
        'mcadam' => '38115 30th St E, Palmdale, CA 93550',

        // Education
        'college' => '2301 E Palmdale Blvd, Palmdale, CA 93550',
        'library' => '700 E Palmdale Blvd, Palmdale, CA 93550',
        'school' => '2137 E Avenue R, Palmdale, CA 93550',

        // Transportation
        'station' => '39000 Clock Tower Plaza Dr, Palmdale, CA 93550',

        // Restaurants
        'lee' => '830 1/2 E Avenue Q-6, Palmdale, CA 93550',
        'thai' => '957 E Palmdale Blvd, Palmdale, CA 93550',
        'tacos' => '473 E Palmdale Blvd, Palmdale, CA 93550',

        // Shopping
        'vallarta-east' => '1803 E Palmdale Blvd, Palmdale, CA 93550',
        'superior' => '38360 20th St E, Palmdale, CA 93550',
        'vallarta-west' => '440 E Palmdale Blvd, Palmdale, CA 93550',

        // Healthcare
        'hospital' => '38600 Medical Center Dr, Palmdale, CA 93551',

        // Airport
        'bur' => '2827 N Hollywood Way, Burbank, CA 91505',
    ];

    public function handle(): int
    {
        $directory = storage_path('app/neighborhood');
        $path = $directory.'/locations.json';

        File::ensureDirectoryExists($directory);

        // Preserve existing coordinates and photos.
        try {
            $data = File::exists($path)
                ? json_decode(
                    File::get($path),
                    true,
                    512,
                    JSON_THROW_ON_ERROR
                )
                : [
                    'home' => null,
                    'places' => [],
                ];

            if (! is_array($data)) {
                throw new \RuntimeException('Invalid JSON structure.');
            }

            $data['places'] ??= [];

        } catch (\Throwable $e) {
            $this->error('Invalid locations.json: '.$e->getMessage());

            return self::FAILURE;
        }

        $this->info('Setting up StudioPointe Apartments neighborhood...');

        $failed = [];

        foreach (self::ADDRESSES as $id => $address) {

            $existing = $id === 'home'
                ? ($data['home'] ?? null)
                : ($data['places'][$id]['location'] ?? null);

            // Skip existing valid coordinates.
            if ($this->validLocation($existing)) {
                $this->line("Already exists: {$id}");

                continue;
            }

            $this->info("Searching: {$address}");

            try {

                $location = $this->geocode($address);

                if (! $location) {
                    $this->warn("No coordinates found: {$id}");
                    $failed[] = $id;

                    continue;
                }

                if ($id === 'home') {

                    $data['home'] = $location;

                } else {

                    $data['places'][$id] = array_merge(
                        $data['places'][$id] ?? [],
                        [
                            'location' => $location,
                        ]
                    );

                }

                $this->info(
                    "Found: {$id} — {$location[0]}, {$location[1]}"
                );

                // Save after every successful lookup.
                File::put(
                    $path,
                    json_encode(
                        $data,
                        JSON_PRETTY_PRINT |
                        JSON_UNESCAPED_SLASHES |
                        JSON_THROW_ON_ERROR
                    )
                );

            } catch (\Throwable $e) {

                $failed[] = $id;

                $this->error(
                    "Failed: {$id} — ".$e->getMessage()
                );

            } finally {

                // Avoid sending rapid requests.
                sleep(1);

            }
        }

        File::put(
            $path,
            json_encode(
                $data,
                JSON_PRETTY_PRINT |
                JSON_UNESCAPED_SLASHES |
                JSON_THROW_ON_ERROR
            )
        );

        $this->newLine();

        $this->info('Saved: storage/app/neighborhood/locations.json');

        if (! empty($failed)) {

            $this->warn(
                'Unmatched locations: '.implode(', ', $failed)
            );

            $this->warn(
                'Verify and add missing coordinates manually.'
            );
        }

        if (! $this->validLocation($data['home'] ?? null)) {

            $this->error(
                'StudioPointe Apartments coordinates are missing.'
            );

            return self::FAILURE;
        }

        $this->info('Review all address matches before publishing.');

        return empty($failed)
            ? self::SUCCESS
            : self::FAILURE;
    }

    /**
     * Free US Census address geocoding.
     * No Google API key required.
     */
    private function geocode(string $address): ?array
    {
        $response = Http::acceptJson()
            ->connectTimeout(10)
            ->timeout(30)
            ->retry(2, 1000)
            ->get(
                'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress',
                [
                    'address' => $address,
                    'benchmark' => 'Public_AR_Current',
                    'format' => 'json',
                ]
            );

        if (! $response->successful()) {

            throw new \RuntimeException(
                'Geocoder returned HTTP '.$response->status()
            );
        }

        $matches = $response->json(
            'result.addressMatches',
            []
        );

        if (empty($matches)) {
            return null;
        }

        $match = $matches[0];

        $latitude = data_get($match, 'coordinates.y');
        $longitude = data_get($match, 'coordinates.x');

        $location = [$latitude, $longitude];

        if (! $this->validLocation($location)) {
            return null;
        }

        $this->line(
            'Matched address: '.
            ($match['matchedAddress'] ?? $address)
        );

        return [
            (float) $latitude,
            (float) $longitude,
        ];
    }

    private function validLocation($location): bool
    {
        return is_array($location)
            && count($location) === 2
            && isset($location[0], $location[1])
            && is_numeric($location[0])
            && is_numeric($location[1])
            && abs((float) $location[0]) <= 90
            && abs((float) $location[1]) <= 180;
    }
}
