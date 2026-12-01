
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('email_histories', function (Blueprint $table) {
            $table->string('delivery_status', 30)
                ->default('not_attempted');

            $table->timestamp('sent_at')->nullable();

            $table->text('delivery_error')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('email_histories', function (Blueprint $table) {
            $table->dropColumn([
                'delivery_status',
                'sent_at',
                'delivery_error',
            ]);
        });
    }
};
