<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Client\Response;
use App\Services\ChatbotIntelligenceService;
use App\Models\ChatbotConversation;
use Illuminate\Support\Str;

class ChatController extends Controller
{
    protected $intelligenceService;
    
    public function __construct(ChatbotIntelligenceService $intelligenceService)
    {
        $this->intelligenceService = $intelligenceService;
    }
    
    public function sendMessage(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
            'history' => 'nullable|array',
        ]);

        try {
            $sessionId = $request->header('X-Session-ID', Str::uuid());
            $context = $this->prepareConversationContext($request->history ?? []);
            
            $trainingAnswer = $this->intelligenceService->findBestAnswer(
                $request->message,
                $context
            );
            
            $confidenceThreshold = $this->calculateConfidenceThreshold($context, $request->message);
            
            if ($trainingAnswer && $trainingAnswer['confidence'] >= $confidenceThreshold) {
                $this->intelligenceService->logConversation([
                    'session_id' => $sessionId,
                    'user_message' => $request->message,
                    'bot_response' => $trainingAnswer['answer'],
                    'response_source' => 'training_data',
                    'training_data_id' => $trainingAnswer['training_data_id'],
                    'confidence_score' => $trainingAnswer['confidence'],
                    'ip_address' => $request->ip(),
                    'user_agent' => $request->userAgent(),
                ]);
                
                return response()->json([
                    'response' => $trainingAnswer['answer'],
                    'success' => true,
                    'source' => 'training_data',
                    'confidence' => $trainingAnswer['confidence'],
                    'session_id' => $sessionId
                ]);
            }
            
            $apiKey = config('services.gemini.api_key');
            if (!$apiKey) {
                return response()->json([
                    'error' => 'API key tidak dikonfigurasi',
                    'message' => 'Silakan hubungi administrator untuk mengkonfigurasi API key.'
                ], 500);
            }

            $systemPrompt = '';
            try {
                $systemPrompt = Storage::get('system-prompt.txt');
            } catch (\Exception $e) {
                $systemPrompt = 'Anda adalah asisten virtual untuk Portal Investasi Kota Balikpapan. Bantu pengguna dengan informasi tentang investasi di Balikpapan.';
            }
            
            $contents = [];
            $systemInstruction = [
                'parts' => [
                    ['text' => $systemPrompt]
                ]
            ];
            
            if ($request->has('history') && is_array($request->history)) {
                foreach ($request->history as $msg) {
                    if (isset($msg['role']) && isset($msg['content'])) {
                        $contents[] = [
                            'role' => $msg['role'] === 'user' ? 'user' : 'model',
                            'parts' => [
                                ['text' => $msg['content']]
                            ]
                        ];
                    }
                }
            }
            
            $contents[] = [
                'role' => 'user',
                'parts' => [
                    ['text' => $request->message]
                ]
            ];

            $requestPayload = [
                'contents' => $contents,
                'generationConfig' => [
                    'temperature' => 0.7,
                    'topK' => 40,
                    'topP' => 0.95,
                    'maxOutputTokens' => 2048,
                ],
                'safetySettings' => [
                    [
                        'category' => 'HARM_CATEGORY_HARASSMENT',
                        'threshold' => 'BLOCK_MEDIUM_AND_ABOVE'
                    ],
                    [
                        'category' => 'HARM_CATEGORY_HATE_SPEECH',
                        'threshold' => 'BLOCK_MEDIUM_AND_ABOVE'
                    ],
                    [
                        'category' => 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
                        'threshold' => 'BLOCK_MEDIUM_AND_ABOVE'
                    ],
                    [
                        'category' => 'HARM_CATEGORY_DANGEROUS_CONTENT',
                        'threshold' => 'BLOCK_MEDIUM_AND_ABOVE'
                    ],
                ]
            ];

            if (!empty($systemPrompt)) {
                $requestPayload['systemInstruction'] = $systemInstruction;
            }

            $model = 'gemini-2.5-flash';
            
            /** @var \Illuminate\Http\Client\Response $response */
            $response = Http::timeout(30)
                ->withHeaders([
                    'Content-Type' => 'application/json',
                ])
                ->post('https://generativelanguage.googleapis.com/v1/models/' . $model . ':generateContent?key=' . $apiKey, $requestPayload);

            if ($response->failed()) {
                $status = $response->status();
                $errorDetails = null;
                try {
                    $errorDetails = $response->json();
                } catch (\Exception $e) {
                    $errorDetails = ['error' => 'Unable to parse response'];
                }
                
                Log::error('Gemini API Error', [
                    'status' => $status,
                    'response' => $errorDetails,
                    'message' => $request->message
                ]);

                if ($status === 429) {
                    return response()->json([
                        'error' => 'Rate limit exceeded',
                        'message' => 'Sistem sedang sibuk. Silakan tunggu beberapa saat dan coba lagi.'
                    ], 429);
                } elseif ($status === 400) {
                    return response()->json([
                        'error' => 'Invalid request',
                        'message' => 'Permintaan tidak valid. Silakan coba dengan pertanyaan yang berbeda.'
                    ], 400);
                } elseif ($status === 403) {
                    return response()->json([
                        'error' => 'API access denied',
                        'message' => 'Akses API ditolak. Silakan hubungi administrator atau DPMPTSP di 0542-8512311.'
                    ], 403);
                } else {
                    return response()->json([
                        'error' => 'Gagal mendapatkan respons dari AI',
                        'message' => 'Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.'
                    ], 500);
                }
            }

            try {
                $data = $response->json();
            } catch (\Exception $e) {
                Log::error('Gemini API: Unable to parse JSON response', ['error' => $e->getMessage()]);
                return response()->json([
                    'error' => 'Respons tidak valid dari AI',
                    'message' => 'Maaf, saya tidak dapat memproses permintaan Anda saat ini. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.'
                ], 500);
            }
            
            if (!isset($data['candidates']) || empty($data['candidates'])) {
                Log::error('Gemini API: No candidates in response', ['response' => $data]);
                return response()->json([
                    'error' => 'Respons tidak valid dari AI',
                    'message' => 'Maaf, saya tidak dapat memproses permintaan Anda saat ini. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.'
                ], 500);
            }

            $candidate = $data['candidates'][0];
            
            if (isset($candidate['finishReason']) && $candidate['finishReason'] === 'SAFETY') {
                return response()->json([
                    'response' => 'Maaf, saya tidak dapat memproses permintaan tersebut. Silakan ajukan pertanyaan lain terkait investasi di Balikpapan atau hubungi DPMPTSP di 0542-8512311.',
                    'success' => true
                ]);
            }
            
            $aiResponse = $candidate['content']['parts'][0]['text'] ?? 'Maaf, saya tidak dapat memproses permintaan Anda saat ini. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.';

            $this->intelligenceService->logConversation([
                'session_id' => $sessionId,
                'user_message' => $request->message,
                'bot_response' => $aiResponse,
                'response_source' => 'ai',
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);

            return response()->json([
                'response' => $aiResponse,
                'success' => true,
                'source' => 'ai',
                'session_id' => $sessionId
            ]);

        } catch (\Illuminate\Http\Client\ConnectionException $e) {
            Log::error('Gemini API Connection Error', ['error' => $e->getMessage()]);
            return response()->json([
                'error' => 'Koneksi bermasalah',
                'message' => 'Maaf, terjadi masalah koneksi. Silakan periksa koneksi internet Anda dan coba lagi.'
            ], 500);
        } catch (\Illuminate\Http\Client\RequestException $e) {
            Log::error('Gemini API Request Error', ['error' => $e->getMessage()]);
            return response()->json([
                'error' => 'Permintaan gagal',
                'message' => 'Maaf, terjadi kesalahan saat memproses permintaan. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.'
            ], 500);
        } catch (\Exception $e) {
            Log::error('ChatController Error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'error' => 'Terjadi kesalahan sistem',
                'message' => 'Maaf, terjadi kesalahan sistem. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.'
            ], 500);
        }
    }
    
    private function prepareConversationContext(array $history): array
    {
        $context = [];
        $recentHistory = array_slice($history, -5);
        
        foreach ($recentHistory as $message) {
            if (isset($message['role']) && isset($message['content'])) {
                $context[] = [
                    'role' => $message['role'],
                    'content' => $message['content'],
                    'timestamp' => $message['timestamp'] ?? now()->toISOString()
                ];
            }
        }
        
        return $context;
    }
    
    private function calculateConfidenceThreshold(array $context, string $message): float
    {
        $baseThreshold = 0.7;
        
        if (!empty($context)) {
            $baseThreshold -= 0.1;
        }
        
        if (strlen($message) < 20) {
            $baseThreshold -= 0.1;
        }
        
        $questionWords = ['apa', 'bagaimana', 'mengapa', 'kapan', 'dimana', 'siapa', 'berapa'];
        foreach ($questionWords as $word) {
            if (str_contains(strtolower($message), $word)) {
                $baseThreshold -= 0.05;
                break;
            }
        }
        
        return max($baseThreshold, 0.5);
    }

    public function feedback(Request $request)
    {
        try {
            $request->validate([
                'conversation_id' => 'required|string',
                'is_helpful' => 'required|boolean',
                'feedback_text' => 'nullable|string|max:500'
            ]);

            $conversation = ChatbotConversation::where('session_id', $request->conversation_id)
                ->latest()
                ->first();

            if (!$conversation) {
                return response()->json([
                    'success' => false,
                    'message' => 'Conversation not found'
                ], 404);
            }

            $conversation->update([
                'user_satisfied' => $request->is_helpful,
                'user_feedback' => $request->feedback_text
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Feedback berhasil disimpan'
            ]);

        } catch (\Exception $e) {
            Log::error('Feedback Error', [
                'message' => $e->getMessage(),
                'request' => $request->all()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Gagal menyimpan feedback'
            ], 500);
        }
    }
}
