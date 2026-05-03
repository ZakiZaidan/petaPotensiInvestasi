<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChatbotConversation extends Model
{
    protected $fillable = [
        'session_id',
        'user_message',
        'bot_response',
        'response_source',
        'training_data_id',
        'context',
        'confidence_score',
        'user_satisfied',
        'user_feedback',
        'ip_address',
        'user_agent'
    ];

    protected $casts = [
        'context' => 'array',
        'confidence_score' => 'float',
        'user_satisfied' => 'boolean'
    ];

    /**
     * Relationship dengan training data yang digunakan
     */
    public function trainingData(): BelongsTo
    {
        return $this->belongsTo(ChatbotTrainingData::class, 'training_data_id');
    }

    /**
     * Scope untuk sesi tertentu
     */
    public function scopeBySession($query, $sessionId)
    {
        return $query->where('session_id', $sessionId);
    }

    /**
     * Scope untuk sumber respons tertentu
     */
    public function scopeByResponseSource($query, $source)
    {
        return $query->where('response_source', $source);
    }

    /**
     * Scope untuk feedback positif
     */
    public function scopePositiveFeedback($query)
    {
        return $query->where('user_satisfied', true);
    }

    /**
     * Scope untuk feedback negatif
     */
    public function scopeNegativeFeedback($query)
    {
        return $query->where('user_satisfied', false);
    }

    /**
     * Scope untuk conversations dengan confidence score tinggi
     */
    public function scopeHighConfidence($query, $threshold = 0.8)
    {
        return $query->where('confidence_score', '>=', $threshold);
    }

    /**
     * Get conversations berdasarkan tanggal
     */
    public function scopeByDateRange($query, $startDate, $endDate)
    {
        return $query->whereBetween('created_at', [$startDate, $endDate]);
    }
}
