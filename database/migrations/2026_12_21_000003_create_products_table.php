<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')
                ->constrained('categories')
                ->restrictOnDelete()
                ->cascadeOnUpdate();

            $table->string('name', 200);
            $table->string('model_code', 100)->nullable();
            $table->string('slug', 220)->unique();
            $table->string('brand', 100)->nullable();
            $table->string('business_scale', 100)->nullable();
            $table->text('short_description')->nullable();
            $table->longText('description')->nullable();
            $table->json('specifications')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->enum('status', ['draft', 'published', 'archived'])->default('published');
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();

            $table->index('model_code', 'idx_products_model_code');
            $table->index('name', 'idx_products_name');
            $table->index('is_featured', 'idx_products_featured');
            $table->index('status', 'idx_products_status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};