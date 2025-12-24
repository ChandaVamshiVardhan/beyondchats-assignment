<?php

use App\Http\Controllers\ArticleController;
use Illuminate\Support\Facades\Route;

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

/*
|--------------------------------------------------------------------------
| Article CRUD Routes
|--------------------------------------------------------------------------
*/

// Get the latest article (for NodeJS script)
Route::get('/articles/latest', [ArticleController::class, 'latest']);

// Get articles with their updated versions (for React frontend)
Route::get('/articles/with-versions', [ArticleController::class, 'withVersions']);

// Standard CRUD routes
Route::apiResource('articles', ArticleController::class);


