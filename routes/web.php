<?php

use App\Http\Controllers\AdminInvestmentController;
use App\Http\Controllers\InvestmentController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\Admin\ContactMessageController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return redirect()->route('investasi.index');
})->name('home');

// Investment Portal Routes (Public)
Route::prefix('investasi')->name('investasi.')->middleware(['web'])->group(function () {
    Route::get('/', [InvestmentController::class, 'index'])->name('index');
    Route::get('/peta', [InvestmentController::class, 'peta'])->name('peta');
    Route::get('/infrastruktur', [InvestmentController::class, 'infrastruktur'])->name('infrastruktur');
    Route::get('/peluang', [InvestmentController::class, 'peluang'])->name('peluang');
    Route::get('/peluang/{id}', [\App\Http\Controllers\PeluangInvestasiController::class, 'show'])->name('peluang.show');
    Route::get('/regulasi', [InvestmentController::class, 'regulasi'])->name('regulasi');
    Route::get('/profil-daerah', [InvestmentController::class, 'profilDaerah'])->name('profil.daerah');
    Route::get('/kalkulator', [InvestmentController::class, 'kalkulator'])->name('kalkulator');
    Route::get('/kontak', [InvestmentController::class, 'kontak'])->name('kontak');
    Route::post('/kontak', [ContactController::class, 'store'])->name('contact.store');
    Route::post('/hitung', [InvestmentController::class, 'hitungInvestasi'])->name('hitung');
});

// API Routes
Route::prefix('api/investasi')->group(function () {
    Route::get('/locations', [InvestmentController::class, 'apiLocations']);
    Route::get('/statistics', [InvestmentController::class, 'apiStatistics']);
});

// Chatbot API Routes
Route::post('/api/chat', [\App\Http\Controllers\ChatController::class, 'sendMessage'])
    ->middleware(['web'])
    ->name('api.chat');

Route::post('/api/chat/feedback', [\App\Http\Controllers\ChatController::class, 'feedback'])
    ->middleware(['web'])
    ->name('api.chat.feedback');

// Admin Routes (Protected)
Route::middleware(['auth', 'verified'])->prefix('admin/investasi')->name('admin.investasi.')->group(function () {
    
    Route::get('/', [AdminInvestmentController::class, 'dashboard'])->name('dashboard');
    
    Route::get('/infrastruktur', [AdminInvestmentController::class, 'infrastrukturIndex'])->name('infrastruktur.index');
    Route::post('/infrastruktur', [AdminInvestmentController::class, 'infrastrukturStore'])->name('infrastruktur.store');
    Route::put('/infrastruktur/{id}', [AdminInvestmentController::class, 'infrastrukturUpdate'])->name('infrastruktur.update');
    Route::delete('/infrastruktur/{id}', [AdminInvestmentController::class, 'infrastrukturDestroy'])->name('infrastruktur.destroy');
    
    Route::get('/peluang', [\App\Http\Controllers\PeluangInvestasiController::class, 'index'])->name('peluang.index');
    Route::get('/peluang/create', [\App\Http\Controllers\PeluangInvestasiController::class, 'create'])->name('peluang.create');
    Route::post('/peluang', [\App\Http\Controllers\PeluangInvestasiController::class, 'store'])->name('peluang.store');
    Route::get('/peluang/{id}/edit', [\App\Http\Controllers\PeluangInvestasiController::class, 'edit'])->name('peluang.edit');
    Route::put('/peluang/{id}', [\App\Http\Controllers\PeluangInvestasiController::class, 'update'])->name('peluang.update');
    Route::delete('/peluang/{id}', [\App\Http\Controllers\PeluangInvestasiController::class, 'destroy'])->name('peluang.destroy');
    
    Route::get('/regulasi', [AdminInvestmentController::class, 'regulasiIndex'])->name('regulasi.index');
    Route::post('/regulasi', [AdminInvestmentController::class, 'regulasiStore'])->name('regulasi.store');
    Route::put('/regulasi/{id}', [AdminInvestmentController::class, 'regulasiUpdate'])->name('regulasi.update');
    Route::delete('/regulasi/{id}', [AdminInvestmentController::class, 'regulasiDestroy'])->name('regulasi.destroy');
    
    Route::get('/statistik', [AdminInvestmentController::class, 'statistikIndex'])->name('statistik.index');
    Route::post('/statistik', [AdminInvestmentController::class, 'statistikStore'])->name('statistik.store');
    Route::get('/statistik', [AdminInvestmentController::class, 'statistikIndex'])->name('statistik.index');
    Route::post('/statistik', [AdminInvestmentController::class, 'statistikStore'])->name('statistik.store');
    Route::put('/statistik/{id}', [AdminInvestmentController::class, 'statistikUpdate'])->name('statistik.update');
    Route::delete('/statistik/{id}', [AdminInvestmentController::class, 'statistikDestroy'])->name('statistik.destroy');
    
    Route::get('/kecamatan', [AdminInvestmentController::class, 'kecamatanIndex'])->name('kecamatan.index');
    Route::post('/kecamatan', [AdminInvestmentController::class, 'kecamatanStore'])->name('kecamatan.store');
    Route::put('/kecamatan/{id}', [AdminInvestmentController::class, 'kecamatanUpdate'])->name('kecamatan.update');
    Route::delete('/kecamatan/{id}', [AdminInvestmentController::class, 'kecamatanDestroy'])->name('kecamatan.destroy');
    
    Route::get('/messages', [ContactMessageController::class, 'index'])->name('messages.index');
    Route::get('/messages', [ContactMessageController::class, 'index'])->name('messages.index');
    Route::get('/messages/{contactMessage}', [ContactMessageController::class, 'show'])->name('messages.show');
    Route::patch('/messages/{contactMessage}/read', [ContactMessageController::class, 'markAsRead'])->name('messages.read');
    Route::patch('/messages/{contactMessage}/unread', [ContactMessageController::class, 'markAsUnread'])->name('messages.unread');
    Route::delete('/messages/{contactMessage}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');
    
    Route::prefix('chatbot')->name('chatbot.')->group(function () {
        Route::get('/training', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'index'])->name('training.index');
        Route::get('/training/create', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'create'])->name('training.create');
        Route::post('/training', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'store'])->name('training.store');
        Route::get('/training/{trainingData}/edit', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'edit'])->name('training.edit');
        Route::put('/training/{trainingData}', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'update'])->name('training.update');
        Route::delete('/training/{trainingData}', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'destroy'])->name('training.destroy');
        Route::get('/analytics', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'analytics'])->name('analytics');
        Route::get('/conversations', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'conversations'])->name('conversations');
        Route::post('/test', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'test'])->name('test');
        Route::post('/import', [\App\Http\Controllers\Admin\ChatbotTrainingController::class, 'import'])->name('import');
    });
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';

