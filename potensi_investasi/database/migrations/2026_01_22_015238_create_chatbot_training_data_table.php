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
        Schema::create('chatbot_training_data', function (Blueprint $table) {
            $table->id();
            $table->string('category')->index(); // Kategori: investasi, regulasi, infrastruktur, dll
            $table->text('question'); // Pertanyaan dari user
            $table->longText('answer'); // Jawaban yang diharapkan
            $table->json('keywords')->nullable(); // Keywords untuk pencarian
            $table->integer('priority')->default(1); // Prioritas jawaban (1-10)
            $table->boolean('is_active')->default(true); // Status aktif
            $table->unsignedBigInteger('created_by')->nullable(); // Admin yang membuat
            $table->unsignedBigInteger('updated_by')->nullable(); // Admin yang update
            $table->timestamps();
            
            // Indexes untuk performa
            $table->index(['category', 'is_active']);
            $table->index('priority');
            $table->fullText(['question', 'answer']); // Full text search
            
            // Foreign keys
            $table->foreign('created_by')->references('id')->on('users')->onDelete('set null');
            $table->foreign('updated_by')->references('id')->on('users')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chatbot_training_data');
    }
};
