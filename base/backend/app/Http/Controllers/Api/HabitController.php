<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Habit;
use Illuminate\Http\Request;

class HabitController extends Controller
{
    public function index(Request $request)
    {
        return Habit::where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
        ]);

        $habit = Habit::create([
            'user_id' => $request->user()->id,
            'name' => $request->name,
            'description' => $request->description,
            'category' => $request->category,
            'frequency' => $request->frequency,
            'target_days' => $request->targetDays,
            'icon' => $request->icon,
            'color' => $request->color,
            'is_archived' => false,
        ]);

        return response()->json($habit);
    }

    public function update(Request $request, $id)
    {
        $habit = Habit::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $habit->update([
            'name' => $request->name,
            'description' => $request->description,
            'category' => $request->category,
            'frequency' => $request->frequency,
            'target_days' => $request->targetDays,
            'icon' => $request->icon,
            'color' => $request->color,
            'is_archived' => $request->isArchived,
        ]);

        return response()->json($habit);
    }

    public function destroy(Request $request, $id)
    {
        $habit = Habit::where('user_id', $request->user()->id)
            ->findOrFail($id);

        $habit->delete();

        return response()->json([
            'message' => 'Habit deleted'
        ]);
    }
}