<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('email_histories', function (Blueprint $table) {
            if (!Schema::hasColumn('email_histories', 'recipient_emails')) {
                $table->string('recipient_emails', 500)->nullable()->after('delivery_status');
            }
        });
    }

    public function down(): void
    {
        Schema::table('email_histories', function (Blueprint $table) {
            if (Schema::hasColumn('email_histories', 'recipient_emails')) {
                $table->dropColumn('recipient_emails');
            }
        });
    }
};
