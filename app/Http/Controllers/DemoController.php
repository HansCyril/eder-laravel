<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demo;

class DemoController extends Controller
{
    public function store(Request $request)
    {
        // Validate the request
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
        ]);

        // Save the data to the database
        Demo::create([
            'first_name' => $validated['firstName'],
            'last_name' => $validated['lastName'],
        ]);

        return response()->json(['message' => 'Data saved successfully!'], 200);
    }

    // Update method
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
        ]);

        $demo = Demo::find($id);

        if (!$demo) {
            return response()->json(['message' => 'Data not found'], 404);
        }

        $demo->first_name = $validated['firstName'];
        $demo->last_name = $validated['lastName'];
        $demo->save();

        return response()->json(['message' => 'Data updated successfully!'], 200);
    }

    // Delete method
    public function destroy($id)
    {
        $demo = Demo::find($id);

        if (!$demo) {
            return response()->json(['message' => 'Data not found'], 404);
        }

        $demo->delete();

        return response()->json(['message' => 'Data deleted successfully!'], 200);
    }
}
