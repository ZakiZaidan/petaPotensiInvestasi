<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('chatbot_conversations', function (Blueprint $table) {
            $table->id();
            $table->string('session_id')->index(); // ID sesi percakapan
            $table->text('user_message'); // Pesan dari user
            $table->longText('bot_response'); // Respons dari bot
            $table->string('response_source')->default('ai'); // Sumber: 'ai', 'training_data', 'fallback'
            $table->unsignedBigInteger('training_data_id')->nullable(); // ID training data yang digunakan
            $table->json('context')->nullable(); // Konteks percakapan
            $table->float('confidence_score')->nullable(); // Skor kepercayaan jawaban (0-1)
            $table->boolean('user_satisfied')->nullable(); // Feedback user (thumbs up/down)
            $table->text('user_feedback')->nullable(); // Feedback text dari user
            $table->string('ip_address')->nullable(); // IP address user
            $table->string('user_agent')->nullable(); // Browser user
            $table->timestamps();
            
            // Indexes
            $table->index(['session_id', 'created_at']);
            $table->index('response_source');
            $table->index('user_satisfied');
            $table->fullText('user_message'); // Full text search
            
            // Foreign key
            $table->foreign('training_data_id')->references('id')->on('chatbot_training_data')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chatbot_conversations');
    }
};
