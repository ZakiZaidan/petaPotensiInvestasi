<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ChatbotTrainingData extends Model
{
    protected $table = 'chatbot_training_data';
    
    protected $fillable = [
        'category',
        'question',
        'answer',
        'keywords',
        'priority',
        'is_active',
        'created_by',
        'updated_by'
    ];

    protected $casts = [
        'keywords' => 'array',
        'is_active' => 'boolean',
        'priority' => 'integer'
    ];

    /**
     * Relationship dengan User yang membuat
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Relationship dengan User yang mengupdate
     */
    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    /**
     * Relationship dengan conversations yang menggunakan training data ini
     */
    public function conversations(): HasMany
    {
        return $this->hasMany(ChatbotConversation::class, 'training_data_id');
    }

    /**
     * Scope untuk data aktif
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope untuk kategori tertentu
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Scope untuk pencarian berdasarkan keywords
     */
    public function scopeSearchByKeywords($query, $keywords)
    {
        return $query->where(function ($q) use ($keywords) {
            foreach ($keywords as $keyword) {
                $q->orWhereJsonContains('keywords', $keyword)
                  ->orWhere('question', 'like', "%{$keyword}%")
                  ->orWhere('answer', 'like', "%{$keyword}%");
            }
        });
    }

    /**
     * Scope untuk full text search
     */
    public function scopeFullTextSearch($query, $searchTerm)
    {
        return $query->whereRaw(
            "MATCH(question, answer) AGAINST(? IN NATURAL LANGUAGE MODE)",
            [$searchTerm]
        );
    }

    /**
     * Get training data berdasarkan prioritas
     */
    public function scopeOrderByPriority($query)
    {
        return $query->orderBy('priority', 'desc')->orderBy('created_at', 'desc');
    }
}
