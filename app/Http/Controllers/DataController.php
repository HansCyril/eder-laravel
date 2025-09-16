<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demo;

class DataController extends Controller
{
    /**
     * Store new record
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName'  => 'required|string|max:255',
        ]);

        $data = Demo::create([
            'first_name' => $validated['firstName'],
            'last_name'  => $validated['lastName'],
        ]);

        return response()->json($data, 201);
    }

    /**
     * Fetch all records
     */
    public function fetchData()
    {
        $data = Demo::orderByDesc('created_at')->get();
        return response()->json($data);
    }

    /**
     * Update a record by ID
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName'  => 'required|string|max:255',
        ]);

        $data = Demo::findOrFail($id);

        $data->update([
            'first_name' => $validated['firstName'],
            'last_name'  => $validated['lastName'],
        ]);

        return response()->json(['message' => 'Data updated successfully.']);
    }

    /**
     * Delete a record by ID
     */
    public function destroy($id)
    {
        $data = Demo::findOrFail($id);
        $data->delete();

        return response()->json(['message' => 'Data deleted successfully.']);
    }
}
