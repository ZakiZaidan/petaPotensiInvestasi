<?php

namespace App\Services;

use App\Models\ChatbotTrainingData;
use App\Models\ChatbotConversation;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ChatbotIntelligenceService
{
    public function findBestAnswer(string $userMessage, array $context = []): ?array
    {
        // 1. Preprocessing user message
        $processedMessage = $this->preprocessMessage($userMessage);
        $keywords = $this->extractKeywords($processedMessage);
        $messageIntent = $this->detectIntent($userMessage);
        
        // 2. Analisis konteks percakapan
        $contextualKeywords = $this->extractContextualKeywords($context);
        $conversationTopic = $this->detectConversationTopic($context);
        
        // 3. Cari di training data dengan berbagai metode berbobot
        $candidates = collect();
        
        // Metode 1: Contextual search (prioritas tertinggi)
        if (!empty($contextualKeywords) || $conversationTopic) {
            $contextualResults = $this->findContextualAnswers($userMessage, $contextualKeywords, $conversationTopic);
            foreach ($contextualResults as $result) {
                $candidates->push([
                    'data' => $result,
                    'score' => $this->calculateContextualRelevanceScore($userMessage, $result, $context, 'contextual'),
                    'method' => 'contextual'
                ]);
            }
        }
        
        // Metode 2: Intent-based search
        if ($messageIntent) {
            $intentResults = $this->findAnswersByIntent($messageIntent, $keywords);
            foreach ($intentResults as $result) {
                $candidates->push([
                    'data' => $result,
                    'score' => $this->calculateContextualRelevanceScore($userMessage, $result, $context, 'intent'),
                    'method' => 'intent'
                ]);
            }
        }
        
        // Metode 3: Enhanced keyword matching dengan konteks
        if (!empty($keywords)) {
            $enhancedKeywords = array_merge($keywords, $contextualKeywords);
            $keywordResults = ChatbotTrainingData::active()
                ->searchByKeywords($enhancedKeywords)
                ->orderByPriority()
                ->limit(8)
                ->get();
            
            foreach ($keywordResults as $result) {
                $candidates->push([
                    'data' => $result,
                    'score' => $this->calculateContextualRelevanceScore($userMessage, $result, $context, 'enhanced_keyword'),
                    'method' => 'enhanced_keyword'
                ]);
            }
        }
        
        // Metode 5: Fallback - Simple text search jika belum ada kandidat
        if ($candidates->isEmpty()) {
            $fallbackResults = ChatbotTrainingData::active()
                ->where(function ($query) use ($userMessage) {
                    $query->where('question', 'like', "%{$userMessage}%")
                          ->orWhere('answer', 'like', "%{$userMessage}%");
                })
                ->orderByPriority()
                ->limit(5)
                ->get();
            
            foreach ($fallbackResults as $result) {
                $candidates->push([
                    'data' => $result,
                    'score' => $this->calculateContextualRelevanceScore($userMessage, $result, $context, 'fallback'),
                    'method' => 'fallback'
                ]);
            }
        }
        
        // Metode 4: Semantic similarity dengan konteks
        $similarityResults = $this->findSimilarQuestions($userMessage, $contextualKeywords);
        foreach ($similarityResults as $result) {
            $candidates->push([
                'data' => $result,
                'score' => $this->calculateContextualRelevanceScore($userMessage, $result, $context, 'semantic'),
                'method' => 'semantic'
            ]);
        }
        
        // 4. Filter dan ranking kandidat
        $filteredCandidates = $this->filterAndRankCandidates($candidates, $userMessage, $context);
        
        // 5. Pilih kandidat terbaik dengan threshold dinamis
        $dynamicThreshold = $this->calculateDynamicThreshold($context, $messageIntent);
        $bestCandidate = $filteredCandidates->first();
        
        // Debug logging
        Log::info('AI Search Debug', [
            'message' => $userMessage,
            'candidates_count' => $candidates->count(),
            'filtered_count' => $filteredCandidates->count(),
            'threshold' => $dynamicThreshold,
            'best_score' => $bestCandidate ? $bestCandidate['score'] : 'none'
        ]);
        
        if ($bestCandidate && $bestCandidate['score'] >= $dynamicThreshold) {
            return [
                'answer' => $this->enhanceAnswerWithContext($bestCandidate['data']->answer, $context, $userMessage),
                'confidence' => $bestCandidate['score'],
                'source' => 'training_data',
                'training_data_id' => $bestCandidate['data']->id,
                'method' => $bestCandidate['method'],
                'context_used' => !empty($contextualKeywords) || $conversationTopic,
                'intent' => $messageIntent
            ];
        }
        
        return null;
    }
    
    private function preprocessMessage(string $message): string
    {
        $message = strtolower($message);
        $message = preg_replace('/[^\p{L}\p{N}\s]/u', ' ', $message);
        $message = preg_replace('/\s+/', ' ', $message);
        
        return trim($message);
    }
    
    private function extractKeywords(string $message): array
    {
        $message = $this->preprocessMessage($message);
        $stopwords = [
            'dan', 'atau', 'yang', 'di', 'ke', 'dari', 'untuk', 'dengan', 'pada', 'dalam',
            'adalah', 'ini', 'itu', 'saya', 'anda', 'kita', 'mereka', 'dia', 'ada', 'tidak',
            'bisa', 'dapat', 'akan', 'sudah', 'telah', 'sedang', 'juga', 'hanya', 'masih',
            'bagaimana', 'mengapa', 'kapan', 'dimana', 'siapa', 'apa', 'berapa'
        ];
        
        $words = explode(' ', $message);
        $keywords = [];
        
        foreach ($words as $word) {
            $word = trim($word);
            if (strlen($word) > 2 && !in_array($word, $stopwords)) {
                $keywords[] = $word;
            }
        }
        
        return array_unique($keywords);
    }
    
    private function detectIntent(string $message): ?string
    {
        $message = strtolower($message);
        $intents = [
            'question' => ['apa', 'bagaimana', 'mengapa', 'kapan', 'dimana', 'siapa', 'berapa', 'apakah'],
            'request_info' => ['info', 'informasi', 'detail', 'penjelasan', 'keterangan'],
            'procedure' => ['cara', 'prosedur', 'langkah', 'proses', 'tahap'],
            'location' => ['lokasi', 'tempat', 'alamat', 'dimana', 'posisi'],
            'contact' => ['kontak', 'telepon', 'email', 'hubungi', 'nomor'],
            'investment' => ['investasi', 'modal', 'bisnis', 'usaha', 'peluang'],
            'regulation' => ['regulasi', 'peraturan', 'aturan', 'hukum', 'izin'],
            'infrastructure' => ['infrastruktur', 'fasilitas', 'sarana', 'prasarana']
        ];
        
        foreach ($intents as $intent => $patterns) {
            foreach ($patterns as $pattern) {
                if (str_contains($message, $pattern)) {
                    return $intent;
                }
            }
        }
        
        return null;
    }
    
    private function extractContextualKeywords(array $context): array
    {
        $contextualKeywords = [];
        
        foreach ($context as $message) {
            if (isset($message['content'])) {
                $keywords = $this->extractKeywords($message['content']);
                $contextualKeywords = array_merge($contextualKeywords, $keywords);
            }
        }
        
        $keywordCounts = array_count_values($contextualKeywords);
        arsort($keywordCounts);
        return array_slice(array_keys($keywordCounts), 0, 5);
    }
    
    private function detectConversationTopic(array $context): ?string
    {
        if (empty($context)) return null;
        
        $topics = [
            'investasi' => ['investasi', 'modal', 'bisnis', 'usaha', 'peluang', 'investor'],
            'regulasi' => ['regulasi', 'peraturan', 'aturan', 'izin', 'hukum'],
            'infrastruktur' => ['infrastruktur', 'fasilitas', 'jalan', 'bandara', 'pelabuhan'],
            'pariwisata' => ['wisata', 'pariwisata', 'hotel', 'resort', 'destinasi'],
            'lokasi' => ['lokasi', 'tempat', 'alamat', 'daerah', 'wilayah'],
            'kontak' => ['kontak', 'telepon', 'email', 'hubungi']
        ];
        
        $topicScores = [];
        
        foreach ($context as $message) {
            if (isset($message['content'])) {
                $content = strtolower($message['content']);
                
                foreach ($topics as $topic => $keywords) {
                    $score = 0;
                    foreach ($keywords as $keyword) {
                        if (str_contains($content, $keyword)) {
                            $score++;
                        }
                    }
                    $topicScores[$topic] = ($topicScores[$topic] ?? 0) + $score;
                }
            }
        }
        
        if (empty($topicScores)) return null;
        
        arsort($topicScores);
        $topTopic = array_key_first($topicScores);
        
        return $topicScores[$topTopic] > 0 ? $topTopic : null;
    }
    
    private function findContextualAnswers(string $userMessage, array $contextualKeywords, ?string $topic): \Illuminate\Database\Eloquent\Collection
    {
        $query = ChatbotTrainingData::active();
        
        if ($topic) {
            $query->where('category', $topic);
        }
        
        if (!empty($contextualKeywords)) {
            $query->where(function ($q) use ($contextualKeywords) {
                foreach ($contextualKeywords as $keyword) {
                    $q->orWhereJsonContains('keywords', $keyword)
                      ->orWhere('question', 'like', "%{$keyword}%")
                      ->orWhere('answer', 'like', "%{$keyword}%");
                }
            });
        }
        
        return $query->orderByPriority()->limit(5)->get();
    }
    
    private function findAnswersByIntent(string $intent, array $keywords): \Illuminate\Database\Eloquent\Collection
    {
        $intentCategories = [
            'question' => ['umum', 'investasi'],
            'request_info' => ['umum', 'investasi', 'regulasi'],
            'procedure' => ['prosedur', 'regulasi'],
            'location' => ['lokasi', 'infrastruktur'],
            'contact' => ['kontak'],
            'investment' => ['investasi', 'peluang'],
            'regulation' => ['regulasi'],
            'infrastructure' => ['infrastruktur']
        ];
        
        $categories = $intentCategories[$intent] ?? ['umum'];
        
        $query = ChatbotTrainingData::active()
            ->whereIn('category', $categories);
        
        if (!empty($keywords)) {
            $query->where(function ($q) use ($keywords) {
                foreach ($keywords as $keyword) {
                    $q->orWhereJsonContains('keywords', $keyword)
                      ->orWhere('question', 'like', "%{$keyword}%")
                      ->orWhere('answer', 'like', "%{$keyword}%");
                }
            });
        }
        
        return $query->orderByPriority()->limit(5)->get();
    }
    
    private function calculateContextualRelevanceScore(string $userMessage, ChatbotTrainingData $trainingData, array $context, string $method): float
    {
        $baseScore = $this->calculateRelevanceScore($userMessage, $trainingData, $method);
        
        $contextBoost = 0;
        $contextualKeywords = $this->extractContextualKeywords($context);
        
        if (!empty($contextualKeywords)) {
            $trainingKeywords = $trainingData->keywords ?? [];
            $contextMatches = count(array_intersect($contextualKeywords, $trainingKeywords));
            $contextBoost = ($contextMatches / max(count($contextualKeywords), 1)) * 0.3;
        }
        
        $topicBoost = 0;
        $conversationTopic = $this->detectConversationTopic($context);
        if ($conversationTopic && $trainingData->category === $conversationTopic) {
            $topicBoost = 0.2;
        }
        
        $methodMultiplier = match($method) {
            'contextual' => 1.2,
            'intent' => 1.1,
            'enhanced_keyword' => 1.0,
            'semantic' => 0.9,
            'fallback' => 0.8,
            default => 1.0
        };
        
        $finalScore = ($baseScore + $contextBoost + $topicBoost) * $methodMultiplier;
        
        return min($finalScore, 1.0);
    }
    
    private function filterAndRankCandidates($candidates, string $userMessage, array $context)
    {
        return $candidates
            ->unique(function ($candidate) {
                return $candidate['data']->id;
            })
            ->sortByDesc('score')
            ->take(3);
    }
    
    private function calculateDynamicThreshold(array $context, ?string $intent): float
    {
        $baseThreshold = 0.6;
        
        if (!empty($context)) {
            $baseThreshold -= 0.1;
        }
        
        if ($intent) {
            $baseThreshold -= 0.05;
        }
        
        return max($baseThreshold, 0.4);
    }
    
    private function enhanceAnswerWithContext(string $answer, array $context, string $userMessage): string
    {
        return $answer;
    }
    
    private function findSimilarQuestions(string $userMessage, array $contextualKeywords = []): \Illuminate\Database\Eloquent\Collection
    {
        $userWords = $this->extractKeywords($userMessage);
        $allKeywords = array_merge($userWords, $contextualKeywords);
        
        if (empty($allKeywords)) {
            return collect();
        }
        
        $results = ChatbotTrainingData::active()
            ->where(function ($query) use ($allKeywords) {
                foreach ($allKeywords as $word) {
                    $query->orWhere('question', 'like', "%{$word}%")
                          ->orWhere('answer', 'like', "%{$word}%")
                          ->orWhereJsonContains('keywords', $word);
                }
            })
            ->orderByPriority()
            ->limit(10)
            ->get();
        
        return $results;
    }
    
    private function calculateRelevanceScore(string $userMessage, ChatbotTrainingData $trainingData, string $method): float
    {
        $score = 0;
        
        switch ($method) {
            case 'fulltext':
                $score = 0.9;
                break;
                
            case 'keyword':
            case 'enhanced_keyword':
            case 'fallback':
                $userKeywords = $this->extractKeywords($userMessage);
                $trainingKeywords = $trainingData->keywords ?? [];
                
                if (empty($userKeywords)) {
                    $score = 0;
                    break;
                }
                
                $matchCount = count(array_intersect($userKeywords, $trainingKeywords));
                $questionSimilarity = $this->calculateTextSimilarity($userMessage, $trainingData->question);
                $answerSimilarity = $this->calculateTextSimilarity($userMessage, $trainingData->answer);
                
                $keywordScore = $matchCount > 0 ? ($matchCount / count($userKeywords)) : 0;
                $textScore = max($questionSimilarity, $answerSimilarity);
                $score = max($keywordScore * 0.8, $textScore * 0.7);
                
                if ($this->isRelevantCategory($userMessage, $trainingData->category)) {
                    $score += 0.2;
                }
                break;
                
            case 'similarity':
            case 'semantic':
                $score = $this->calculateTextSimilarity($userMessage, $trainingData->question) * 0.7;
                break;
        }
        
        $priorityBoost = ($trainingData->priority / 10) * 0.1;
        $score += $priorityBoost;
        
        return min($score, 1.0);
    }
    
    private function isRelevantCategory(string $message, string $category): bool
    {
        $message = strtolower($message);
        $categoryKeywords = [
            'investasi' => ['investasi', 'modal', 'bisnis', 'usaha', 'peluang'],
            'regulasi' => ['regulasi', 'peraturan', 'aturan', 'izin', 'hukum'],
            'infrastruktur' => ['infrastruktur', 'fasilitas', 'jalan', 'bandara'],
            'kontak' => ['kontak', 'telepon', 'email', 'alamat', 'hubungi'],
            'lokasi' => ['lokasi', 'tempat', 'alamat', 'dimana'],
            'prosedur' => ['cara', 'prosedur', 'langkah', 'proses']
        ];
        
        $keywords = $categoryKeywords[$category] ?? [];
        
        foreach ($keywords as $keyword) {
            if (str_contains($message, $keyword)) {
                return true;
            }
        }
        
        return false;
    }
    
    
    private function calculateTextSimilarity(string $text1, string $text2): float
    {
        $words1 = $this->extractKeywords($text1);
        $words2 = $this->extractKeywords($text2);
        
        if (empty($words1) || empty($words2)) {
            return 0;
        }
        
        $intersection = count(array_intersect($words1, $words2));
        $union = count(array_unique(array_merge($words1, $words2)));
        
        return $union > 0 ? $intersection / $union : 0;
    }
    
    public function logConversation(array $data): ChatbotConversation
    {
        return ChatbotConversation::create([
            'session_id' => $data['session_id'] ?? Str::uuid(),
            'user_message' => $data['user_message'],
            'bot_response' => $data['bot_response'],
            'response_source' => $data['response_source'] ?? 'ai',
            'training_data_id' => $data['training_data_id'] ?? null,
            'context' => $data['context'] ?? [],
            'confidence_score' => $data['confidence_score'] ?? null,
            'ip_address' => $data['ip_address'] ?? null,
            'user_agent' => $data['user_agent'] ?? null,
        ]);
    }
    
    public function getPerformanceAnalytics(int $days = 30): array
    {
        $startDate = now()->subDays($days);
        
        $conversations = ChatbotConversation::where('created_at', '>=', $startDate)->get();
        
        $totalConversations = $conversations->count();
        $trainingDataUsed = $conversations->where('response_source', 'training_data')->count();
        $aiResponses = $conversations->where('response_source', 'ai')->count();
        
        $avgConfidence = $conversations->whereNotNull('confidence_score')->avg('confidence_score');
        $positiveFeedback = $conversations->where('user_satisfied', true)->count();
        $negativeFeedback = $conversations->where('user_satisfied', false)->count();
        
        return [
            'total_conversations' => $totalConversations,
            'training_data_usage' => [
                'count' => $trainingDataUsed,
                'percentage' => $totalConversations > 0 ? ($trainingDataUsed / $totalConversations) * 100 : 0
            ],
            'ai_responses' => [
                'count' => $aiResponses,
                'percentage' => $totalConversations > 0 ? ($aiResponses / $totalConversations) * 100 : 0
            ],
            'average_confidence' => round($avgConfidence, 2),
            'user_satisfaction' => [
                'positive' => $positiveFeedback,
                'negative' => $negativeFeedback,
                'rate' => ($positiveFeedback + $negativeFeedback) > 0 
                    ? ($positiveFeedback / ($positiveFeedback + $negativeFeedback)) * 100 
                    : 0 
            ]
        ];
    }
    
    public function suggestTrainingData(int $limit = 10): array
    {
        $frequentQuestions = ChatbotConversation::select('user_message')
            ->where('response_source', 'ai')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('user_message')
            ->havingRaw('COUNT(*) >= 3')
            ->orderByRaw('COUNT(*) DESC')
            ->limit($limit)
            ->get();
        
        $suggestions = [];
        foreach ($frequentQuestions as $question) {
            $suggestions[] = [
                'question' => $question->user_message,
                'frequency' => ChatbotConversation::where('user_message', $question->user_message)->count(),
                'suggested_category' => $this->suggestCategory($question->user_message)
            ];
        }
        
        return $suggestions;
    }
    
    private function suggestCategory(string $question): string
    {
        $question = strtolower($question);
        
        $categoryKeywords = [
            'investasi' => ['investasi', 'modal', 'bisnis', 'usaha', 'peluang', 'investor'],
            'regulasi' => ['regulasi', 'peraturan', 'izin', 'perizinan', 'hukum', 'legal'],
            'infrastruktur' => ['infrastruktur', 'jalan', 'listrik', 'air', 'transportasi', 'fasilitas'],
            'lokasi' => ['lokasi', 'tempat', 'daerah', 'wilayah', 'kecamatan', 'alamat'],
            'prosedur' => ['prosedur', 'cara', 'langkah', 'proses', 'bagaimana'],
            'kontak' => ['kontak', 'hubungi', 'telepon', 'email', 'alamat', 'kantor']
        ];
        
        foreach ($categoryKeywords as $category => $keywords) {
            foreach ($keywords as $keyword) {
                if (strpos($question, $keyword) !== false) {
                    return $category;
                }
            }
        }
        
        return 'umum';
    }
}