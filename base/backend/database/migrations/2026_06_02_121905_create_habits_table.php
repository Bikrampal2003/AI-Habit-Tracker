<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('habits', function (Blueprint $table) {

            $table->id();

            $table->foreignId('user_id')
                ->constrained()
                ->onDelete('cascade');

            $table->string('name');

            $table->text('description')->nullable();

            $table->string('category')->default('Health');

            $table->enum('frequency', [
                'daily',
                'weekly'
            ])->default('daily');

            $table->integer('target_days')->default(7);

            $table->string('icon')->nullable();

            $table->string('color')->nullable();

            $table->boolean('is_archived')->default(false);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('habits');
    }
};