<?php

namespace App\Http\Controllers;

use App\Models\Property;

class PropertyController extends Controller
{
    public function index()
    {
        return response()->json(
            Property::orderBy('bedrooms')->get()
        );
    }
}
