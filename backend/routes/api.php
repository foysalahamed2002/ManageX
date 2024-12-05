<?php

// use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\super\NoticeController;
use App\Http\Controllers\super\PackageController;
use Illuminate\Http\Request;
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

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


//Authentication
Route::post('/login',[AuthController::class,'login'] );

Route::group(['middleware'=>'api'],function(){

    //Package
    Route::post('packages', [PackageController::class,'store']);
    Route::get('packages', [PackageController::class,'index']);
    Route::put('packages/{id}', [PackageController::class,'update']);
    Route::get('packages/{id}', [PackageController::class,'show']);
    Route::delete('packages/{id}', [PackageController::class,'destroy']);

    

    Route::post('logout',[AuthController::class,'logout']);
    Route::post('refresh', [AuthController::class,'refresh']);
    Route::post('me',[AuthController::class,'me']);
});

//Notice
Route::post('notice', [NoticeController::class, 'store']);
Route::get('notice', [NoticeController::class, 'index']);
Route::put('notice/{id}', [NoticeController::class, 'update']);
Route::get('notice/{id}', [NoticeController::class, 'show']);
Route::delete('notice/{id}', [NoticeController::class, 'destroy']);