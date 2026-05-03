<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ChatbotTrainingData;
use App\Models\ChatbotConversation;
use App\Services\ChatbotIntelligenceService;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ChatbotTrainingController extends Controller
{
    protected $intelligenceService;
    
    public function __construct(ChatbotIntelligenceService $intelligenceService)
    {
        $this->intelligenceService = $intelligenceService;
    }
    
    /**
     * Halaman utama training chatbot
     */
    public function index(Request $request)
    {
        $query = ChatbotTrainingData::with(['creator', 'updater']);
        
        // Filter berdasarkan kategori
        if ($request->filled('category')) {
            $query->byCategory($request->category);
        }
        
        // Filter berdasarkan status
        if ($request->filled('status')) {
            if ($request->status === 'active') {
                $query->active();
            } elseif ($request->status === 'inactive') {
                $query->where('is_active', false);
            }
        }
        
        // Search
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('question', 'like', "%{$searchTerm}%")
                  ->orWhere('answer', 'like', "%{$searchTerm}%")
                  ->orWhereJsonContains('keywords', $searchTerm);
            });
        }
        
        $trainingData = $query->orderByPriority()->paginate(15);
        
        // Get categories untuk filter
        $categories = ChatbotTrainingData::select('category')
            ->distinct()
            ->pluck('category')
            ->sort();
        
        // Get analytics
        $analytics = $this->intelligenceService->getPerformanceAnalytics();
        
        return Inertia::render('admin/chatbot-training/index', [
            'trainingData' => $trainingData,
            'categories' => $categories,
            'analytics' => $analytics,
            'filters' => $request->only(['category', 'status', 'search'])
        ]);
    }
    
    /**
     * Form untuk membuat training data baru
     */
    public function create()
    {
        $categories = ChatbotTrainingData::select('category')
            ->distinct()
            ->pluck('category')
            ->sort();
            
        return Inertia::render('admin/chatbot-training/create', [
            'categories' => $categories
        ]);
    }
    
    /**
     * Simpan training data baru
     */
    public function store(Request $request)
    {
        $request->validate([
            'category' => 'required|string|max:255',
            'question' => 'required|string',
            'answer' => 'required|string',
            'keywords' => 'nullable|array',
            'keywords.*' => 'string|max:100',
            'priority' => 'required|integer|min:1|max:10',
            'is_active' => 'boolean'
        ]);
        
        ChatbotTrainingData::create([
            'category' => $request->category,
            'question' => $request->question,
            'answer' => $request->answer,
            'keywords' => $request->keywords ?? [],
            'priority' => $request->priority,
            'is_active' => $request->is_active ?? true,
            'created_by' => Auth::id(),
            'updated_by' => Auth::id()
        ]);
        
        return redirect()->route('admin.chatbot.training.index')
            ->with('success', 'Training data berhasil ditambahkan.');
    }
    
    /**
     * Form untuk edit training data
     */
    public function edit(ChatbotTrainingData $trainingData)
    {
        $categories = ChatbotTrainingData::select('category')
            ->distinct()
            ->pluck('category')
            ->sort();
            
        return Inertia::render('admin/chatbot-training/edit', [
            'trainingData' => $trainingData,
            'categories' => $categories
        ]);
    }
    
    /**
     * Update training data
     */
    public function update(Request $request, ChatbotTrainingData $trainingData)
    {
        $request->validate([
            'category' => 'required|string|max:255',
            'question' => 'required|string',
            'answer' => 'required|string',
            'keywords' => 'nullable|array',
            'keywords.*' => 'string|max:100',
            'priority' => 'required|integer|min:1|max:10',
            'is_active' => 'boolean'
        ]);
        
        $trainingData->update([
            'category' => $request->category,
            'question' => $request->question,
            'answer' => $request->answer,
            'keywords' => $request->keywords ?? [],
            'priority' => $request->priority,
            'is_active' => $request->is_active ?? true,
            'updated_by' => Auth::id()
        ]);
        
        return redirect()->route('admin.chatbot.training.index')
            ->with('success', 'Training data berhasil diupdate.');
    }
    
    /**
     * Hapus training data
     */
    public function destroy(ChatbotTrainingData $trainingData)
    {
        $trainingData->delete();
        
        return redirect()->route('admin.chatbot.training.index')
            ->with('success', 'Training data berhasil dihapus.');
    }
    
    /**
     * Halaman analytics dan monitoring
     */
    public function analytics(Request $request)
    {
        $days = $request->get('days', 30);
        $analytics = $this->intelligenceService->getPerformanceAnalytics($days);
        
        // Get conversation trends
        $conversations = ChatbotConversation::selectRaw('DATE(created_at) as date, COUNT(*) as count, response_source')
            ->where('created_at', '>=', now()->subDays($days))
            ->groupBy('date', 'response_source')
            ->orderBy('date')
            ->get();
        
        // Get most used training data
        $topTrainingData = ChatbotTrainingData::withCount('conversations')
            ->orderBy('conversations_count', 'desc')
            ->limit(10)
            ->get();
        
        // Get suggestions for new training data
        $suggestions = $this->intelligenceService->suggestTrainingData(10);
        
        return Inertia::render('admin/chatbot-training/analytics', [
            'analytics' => $analytics,
            'conversationTrends' => $conversations,
            'topTrainingData' => $topTrainingData,
            'suggestions' => $suggestions,
            'days' => $days
        ]);
    }
    
    /**
     * Halaman conversations log
     */
    public function conversations(Request $request)
    {
        $query = ChatbotConversation::with('trainingData');
        
        // Filter berdasarkan source
        if ($request->filled('source')) {
            $query->byResponseSource($request->source);
        }
        
        // Filter berdasarkan feedback
        if ($request->filled('feedback')) {
            if ($request->feedback === 'positive') {
                $query->positiveFeedback();
            } elseif ($request->feedback === 'negative') {
                $query->negativeFeedback();
            }
        }
        
        // Filter berdasarkan tanggal
        if ($request->filled('date_from') && $request->filled('date_to')) {
            $query->byDateRange($request->date_from, $request->date_to);
        }
        
        // Search
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('user_message', 'like', "%{$searchTerm}%")
                  ->orWhere('bot_response', 'like', "%{$searchTerm}%");
            });
        }
        
        $conversations = $query->orderBy('created_at', 'desc')->paginate(20);
        
        return Inertia::render('admin/chatbot-training/conversations', [
            'conversations' => $conversations,
            'filters' => $request->only(['source', 'feedback', 'date_from', 'date_to', 'search'])
        ]);
    }
    
    /**
     * Test chatbot dengan pertanyaan
     */
    public function test(Request $request)
    {
        $request->validate([
            'message' => 'required|string'
        ]);
        
        $result = $this->intelligenceService->findBestAnswer($request->message);
        
        return response()->json([
            'result' => $result,
            'success' => true
        ]);
    }
    
    /**
     * Bulk import training data dari CSV
     */
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt|max:2048'
        ]);
        
        $file = $request->file('file');
        $csvData = file_get_contents($file);
        $rows = array_map('str_getcsv', explode("\n", $csvData));
        $header = array_shift($rows);
        
        $imported = 0;
        foreach ($rows as $row) {
            if (count($row) >= 3) { // Minimal: category, question, answer
                ChatbotTrainingData::create([
                    'category' => $row[0] ?? 'umum',
                    'question' => $row[1] ?? '',
                    'answer' => $row[2] ?? '',
                    'keywords' => isset($row[3]) ? explode(',', $row[3]) : [],
                    'priority' => $row[4] ?? 5,
                    'is_active' => true,
                    'created_by' => Auth::id(),
                    'updated_by' => Auth::id()
                ]);
                $imported++;
            }
        }
        
        return redirect()->route('admin.chatbot.training.index')
            ->with('success', "Berhasil import {$imported} training data.");
    }
}
