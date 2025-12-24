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
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('excerpt')->nullable();
            $table->longText('content');
            $table->string('author')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->string('source_url')->nullable();
            $table->string('featured_image')->nullable();
            $table->json('tags')->nullable();
            $table->boolean('is_original')->default(true);
            $table->foreignId('parent_id')->nullable()->constrained('articles')->onDelete('cascade');
            $table->timestamps();

            $table->index('is_original');
            $table->index('parent_id');
            $table->index('published_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};


