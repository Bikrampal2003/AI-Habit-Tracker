<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Habit;
use App\Models\HabitLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class HabitLogController extends Controller
{
    public function complete(Request $request, $habitId)
    {
        $habit = Habit::where(
            'user_id',
            $request->user()->id
        )->findOrFail($habitId);

        $date = now()->format('Y-m-d');

        $log = HabitLog::firstOrCreate([
            'habit_id' => $habit->id,
            'completed_date' => $date
        ]);

        return response()->json($log);
    }

    public function logs(Request $request)
    {
        return HabitLog::whereHas('habit', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })->get();
    }

    public function today(Request $request)
    {
        $today = now()->format('Y-m-d');

        return HabitLog::whereHas('habit', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })
            ->where('completed_date', $today)
            ->get()
            ->map(function ($log) {
                return [
                    'id' => $log->id,
                    'habitId' => $log->habit_id,
                    'completedDate' => $log->completed_date,
                ];
            });
    }

    public function range(Request $request)
    {
        $start = $request->start;
        $end = $request->end;

        return HabitLog::whereHas('habit', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })
            ->whereBetween('completed_date', [$start, $end])
            ->get()
            ->map(function ($log) {
                return [
                    'id' => $log->id,
                    'habitId' => $log->habit_id,
                    'completedDate' => $log->completed_date,
                ];
            });
    }

    public function heatmap(Request $request)
    {
        return HabitLog::whereHas('habit', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })
            ->get()
            ->groupBy('completed_date')
            ->map(function ($logs, $date) {
                return [
                    'date' => $date,
                    'count' => count($logs),
                ];
            })
            ->values();
    }

    public function store(Request $request)
    {
        $request->validate([
            'habitId' => 'required',
            'date' => 'required'
        ]);

        $habit = Habit::where(
            'user_id',
            $request->user()->id
        )->findOrFail($request->habitId);

        $log = HabitLog::firstOrCreate([
            'habit_id' => $habit->id,
            'completed_date' => $request->date
        ]);

        return response()->json([
            'id' => $log->id,
            'habitId' => $log->habit_id,
            'completedDate' => $log->completed_date
        ]);
    }

    public function destroy(Request $request)
    {
        $habit = Habit::where(
            'user_id',
            $request->user()->id
        )->findOrFail($request->habitId);

        HabitLog::where(
            'habit_id',
            $habit->id
        )
            ->where(
                'completed_date',
                $request->date
            )
            ->delete();

        return response()->json([
            'message' => 'Deleted'
        ]);
    }
    public function stats(Request $request)
    {
        $user = $request->user();

        $habits = Habit::where('user_id', $user->id)->get();

        $perHabit = [];

        foreach ($habits as $habit) {

            $logs = HabitLog::where('habit_id', $habit->id)->get();

            $perHabit[] = [
                'habitId' => $habit->id,
                'name' => $habit->name,
                'icon' => $habit->icon,
                'color' => $habit->color,
                'currentStreak' => $logs->count(),
                'longestStreak' => $logs->count(),
                'completions30d' => $logs->count(),
            ];
        }

        return response()->json([
            'perHabit' => $perHabit
        ]);
    }
    

    public function weeklyReport(Request $request)
    {
        $user = $request->user();

        $habits = Habit::where(
            'user_id',
            $user->id
        )->get();

        $completionCount = HabitLog::whereHas(
            'habit',
            function ($q) use ($user) {
                $q->where(
                    'user_id',
                    $user->id
                );
            }
        )->count();

        $habitSummary = "";

        foreach ($habits as $habit) {

            $count = HabitLog::where(
                'habit_id',
                $habit->id
            )->count();

            $habitSummary .=
                "{$habit->name}: {$count} completions\n";
        }

        $prompt = "
You are an AI productivity coach.

Analyze the user's weekly habit data.

Active Habits: {$habits->count()}
Total Completions: {$completionCount}

Habits:
{$habitSummary}

Generate:

1. Weekly Summary
2. Strongest Habit
3. Weakest Habit
4. Personalized Suggestions
5. Goal For Next Week
6. Motivational Message

Keep it under 250 words.
";

        $response = Http::post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="
                . config('services.gemini.api_key'),
            [
                "contents" => [
                    [
                        "parts" => [
                            [
                                "text" => $prompt
                            ]
                        ]
                    ]
                ]
            ]
        );

        if (!$response->successful()) {
            return response()->json([
                'content' => 'Gemini Error: ' . $response->body()
            ]);
        }

        return response()->json([
            'content' =>
            $response['candidates'][0]['content']['parts'][0]['text']
                ?? json_encode($response->json(), JSON_PRETTY_PRINT)
        ]);
    }
    public function chat(Request $request)
{
    $request->validate([
        'message' => 'required|string'
    ]);

    $prompt = "
You are AI Habit Tracker Assistant.

Rules:
- Only answer questions about habits, productivity, study, fitness, sleep, motivation and health.
- Keep answers under 150 words.
- Be friendly.
- Give practical advice.

User:
{$request->message}
";

    $response = Http::post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key="
        . config('services.gemini.api_key'),
        [
            "contents" => [
                [
                    "parts" => [
                        [
                            "text" => $prompt
                        ]
                    ]
                ]
            ]
        ]
    );

    if (!$response->successful()) {
        return response()->json([
            'reply' => 'Gemini Error: ' . $response->body()
        ]);
    }

    return response()->json([
        'reply' =>
        $response['candidates'][0]['content']['parts'][0]['text']
        ?? 'Sorry, I could not generate a response.'
    ]);
}
    
}
