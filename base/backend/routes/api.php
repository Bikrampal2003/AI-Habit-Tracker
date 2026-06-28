<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\HabitController;
use App\Http\Controllers\Api\HabitLogController;
use App\Http\Controllers\Api\AdminController;


Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
Route::post('/ai/chat', [HabitLogController::class, 'chat']);

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    return response()->json([
        'user' => $request->user()
    ]);
});

Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/habits', [HabitController::class, 'index']);

    Route::post('/habits', [HabitController::class, 'store']);

    Route::put('/habits/{id}', [HabitController::class, 'update']);

    Route::delete('/habits/{id}', [HabitController::class, 'destroy']);

    Route::get('/logs/today', [HabitLogController::class, 'today']);

Route::get('/logs/range', [HabitLogController::class, 'range']);

Route::get('/logs/heatmap', [HabitLogController::class, 'heatmap']);

Route::post('/logs', [HabitLogController::class, 'store']);

Route::delete('/logs', [HabitLogController::class, 'destroy']);

Route::get('/admin/users', [AdminController::class, 'users']);

Route::get('/admin/users/{id}', [AdminController::class, 'userDetails']);

    Route::post(
        '/habits/{id}/complete',
        [HabitLogController::class, 'complete']
    );

    Route::get(
        '/logs',
        [HabitLogController::class, 'logs']
    );
    Route::get('/logs/stats', [HabitLogController::class, 'stats']);

Route::post('/ai/weekly-report', [HabitLogController::class, 'weeklyReport']);

Route::get(
    '/admin/dashboard',
    [AdminController::class, 'dashboard']
);
Route::delete(
    '/admin/users/{id}',
    [AdminController::class, 'deleteUser']
);
Route::get(
    '/admin/habits',
    [AdminController::class, 'habits']
);

Route::delete(
    '/admin/habits/{id}',
    [AdminController::class, 'deleteHabit']
);
Route::get(
    '/admin/analytics',
    [AdminController::class, 'analytics']
);
Route::get(
    '/admin/activity-logs',
    [AdminController::class, 'activityLogs']
);
Route::post(
    '/admin/profile/update',
    [AdminController::class, 'updateProfile']
);
Route::post(
    '/admin/profile/avatar',
    [AdminController::class, 'updateAvatar']
);
});
