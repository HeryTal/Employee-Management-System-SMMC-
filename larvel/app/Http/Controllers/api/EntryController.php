<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Entry;

class EntryController extends Controller
{
    public function index()
    {
        $entries = Entry::all();
        return response()->json($entries);
    }

    public function store(Request $request)
    {
        $entry = Entry::create($request->all());
        return response()->json($entry, 201);
    }

    public function show($id)
    {
        $entry = Entry::find($id);
        if (!$entry) {
            return response()->json(['message' => 'Entry not found'], 404);
        }
        return response()->json($entry);
    }

    public function update(Request $request, $id)
    {
        $entry = Entry::find($id);
        if (!$entry) {
            return response()->json(['message' => 'Entry not found'], 404);
        }
        $entry->update($request->all());
        return response()->json($entry);
    }

    public function destroy($id)
    {
        $entry = Entry::find($id);
        if (!$entry) {
            return response()->json(['message' => 'Entry not found'], 404);
        }
        $entry->delete();
        return response()->json(['message' => 'Entry deleted successfully']);
    }
}
