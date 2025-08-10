<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\api\CongéController;
use App\Http\Controllers\api\entryController;
use App\Http\Controllers\api\SortieController;




Route::get('/employees',[EmployeeController::class,'index']);
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::resource('/employee', EmployeeController::class);
Route::apiResource('entry',EntryController::class);
Route::get('/entry', [EntryController::class, 'index']);
Route::delete('/entry/{ID}', [EntryController::class, 'destroy']);

Route::post('/entry', [EntryController::class, 'store']);
Route::get('/entry/{ID}', [EntryController::class, 'show']);
Route::put('/entry/{ID}', [EntryController::class, 'update']);
Route::delete('/entry/{ID}', [EntryController::class, 'destroy']);


Route::get('/sorties', [SortieController::class, 'index']);
Route::get('/sorties/{ID}', [SortieController::class, 'show']);
Route::post('/sorties', [SortieController::class, 'create']);
Route::put('/sorties/{ID}', [SortieController::class, 'update']);
Route::delete('/sorties/{ID}', [SortieController::class, 'delete']);


Route::get('congés',[CongéController::class,'index']);
Route::get('congés/{id}', [CongéController::class,'show']);
Route::post('congés',[CongéController::class,'store']);
Route::put('congés/{id}',[CongéController::class,'update']);
Route::delete('congédelete/{id}',[CongéController::class,'destroy']);

