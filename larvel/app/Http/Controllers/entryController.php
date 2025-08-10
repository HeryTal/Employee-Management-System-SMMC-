<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Entry;

class EntryController extends Controller
{
public function store(Request $request)
{
$validatedData = $request->validate([
'ID' => 'required|integer',
'Name' => 'required|string|max:255',
'Time' => 'required|date_format:H:i:s',
]);

$entry = Entry::create($validatedData);

return response()->json(['message' => 'Entry created successfully', 'entry' => $entry], 201);
}

// Méthode pour supprimer une entrée
    public function destroy($id, Request $request)
    {
        $entry = Entry::find($id);

        if ($entry) {
            $exitTime = $request->get('exitTime') ?? now(); // Use request data or default to current time

            // Save entry data to 'sorties' table
            DB::table('sorties')->insert([
                'ID' => $entry->ID,
                'Name' => $entry->Name,
                'Time' => $entry->Time,
                'exitTime' => $exitTime,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            // Delete the entry from 'entries' table
            $entry->delete();
            return response()->json(['message' => 'Entry deleted and saved to sorties'], 200);
        }

        return response()->json(['message' => 'Entry not found'], 404);
    }

// Les autres méthodes du contrôleur
}
