<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Habit;
use App\Models\HabitLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminController extends Controller
{
    public function dashboard(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        return response()->json([
            'totalUsers' => User::count(),
            'totalHabits' => Habit::count(),
            'totalCompletions' => HabitLog::count(),

            'users' => User::select(
                'id',
                'name',
                'email',
                'role',
                'created_at'
            )->get()
        ]);
    }
    public function users(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $users = User::withCount('habits')
        ->get()
        ->map(function ($user) {

            $completionCount = HabitLog::whereHas('habit', function ($q) use ($user) {
                $q->where('user_id', $user->id);
            })->count();

            return [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'is_verified' => $user->is_verified,
                'habit_count' => $user->habits_count,
                'completion_count' => $completionCount,
                'created_at' => $user->created_at,
            ];
        });

    return response()->json($users);
}
public function userDetails(Request $request, $id)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $user = User::findOrFail($id);

    $habits = Habit::where('user_id', $user->id)->get();

    $completions = HabitLog::whereHas('habit', function ($q) use ($user) {
        $q->where('user_id', $user->id);
    })->count();

    return response()->json([
        'user' => $user,
        'habits' => $habits,
        'completionCount' => $completions
    ]);
}
public function deleteUser(Request $request, $id)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $user = User::findOrFail($id);

    if ($user->role === 'admin') {
        return response()->json([
            'message' => 'Cannot delete admin'
        ], 400);
    }

    $user->delete();

    return response()->json([
        'message' => 'User deleted successfully'
    ]);
}
public function habits(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    return Habit::with('user')
        ->latest()
        ->get();
}

public function deleteHabit(Request $request, $id)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $habit = Habit::findOrFail($id);

    $habit->delete();

    return response()->json([
        'message' => 'Habit deleted'
    ]);
}
public function analytics(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    return response()->json([
        'totalUsers' => User::count(),

        'totalHabits' => Habit::count(),

        'totalCompletions' => HabitLog::count(),

        'activeHabits' => Habit::where(
            'is_archived',
            0
        )->count(),

        'archivedHabits' => Habit::where(
            'is_archived',
            1
        )->count(),

        'usersByMonth' => User::selectRaw(
            'MONTH(created_at) as month, COUNT(*) as total'
        )
        ->groupBy('month')
        ->orderBy('month')
        ->get(),

        'habitsByMonth' => Habit::selectRaw(
            'MONTH(created_at) as month, COUNT(*) as total'
        )
        ->groupBy('month')
        ->orderBy('month')
        ->get(),

        'categories' => Habit::selectRaw(
            'category, COUNT(*) as total'
        )
        ->groupBy('category')
        ->orderByDesc('total')
        ->get(),
    ]);
}
public function activityLogs(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $logs = HabitLog::with([
        'habit.user'
    ])
    ->latest()
    ->take(100)
    ->get();

    return response()->json($logs);
}
public function updateProfile(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email',
    ]);

    $user = $request->user();

    $user->name = $request->name;
    $user->email = $request->email;

    $user->save();

    return response()->json([
        'message' => 'Profile updated',
        'user' => $user
    ]);
}
public function updateAvatar(Request $request)
{
    if ($request->user()->role !== 'admin') {
        return response()->json([
            'message' => 'Unauthorized'
        ], 403);
    }

    $request->validate([
        'avatar' => 'required|image|max:2048'
    ]);

    $user = $request->user();

    if ($user->avatar) {
        Storage::disk('public')->delete($user->avatar);
    }

    $path = $request->file('avatar')
        ->store('avatars', 'public');

    $user->avatar = $path;
    $user->save();

    return response()->json([
        'message' => 'Avatar updated',
        'avatar' => $path,
        'user' => $user
    ]);
}
}