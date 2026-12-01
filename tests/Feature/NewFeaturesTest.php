<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\EmailHistory;
use App\Models\EmailRecipient;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class NewFeaturesTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_login(): void
    {
        $uniqueEmail = 'resident_'.time().'@example.com';

        // 1. Register
        $regResponse = $this->postJson('/api/auth/register', [
            'name' => 'John Resident',
            'email' => $uniqueEmail,
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $regResponse->assertStatus(201)
            ->assertJsonStructure(['message', 'user' => ['id', 'name', 'email']]);

        // 2. Me
        $meResponse = $this->getJson('/api/auth/me');
        $meResponse->assertStatus(200)
            ->assertJsonPath('user.email', $uniqueEmail);

        // 3. Logout
        $logoutResponse = $this->postJson('/api/auth/logout');
        $logoutResponse->assertStatus(200);

        // 4. Login
        $loginResponse = $this->postJson('/api/auth/login', [
            'email' => $uniqueEmail,
            'password' => 'password123',
        ]);

        $loginResponse->assertStatus(200)
            ->assertJsonPath('user.email', $uniqueEmail);
    }

    public function test_blog_view_like_and_comment(): void
    {
        $blog = Blog::create([
            'title' => 'Test Living Article '.time(),
            'slug' => 'test-living-article-'.time(),
            'category' => 'lifestyle',
            'excerpt' => 'A test excerpt',
            'content' => '<p>Test content for article.</p>',
            'status' => 'published',
            'published_at' => now()->subDay(),
        ]);

        // 1. Record view
        $viewRes = $this->postJson("/api/blogs/{$blog->slug}/view");
        $viewRes->assertStatus(200)
            ->assertJsonStructure(['views_count']);

        $user = User::factory()->create([
            'password' => Hash::make('password123'),
        ]);

        // 2. Like requires auth
        $guestLike = $this->postJson("/api/blogs/{$blog->slug}/like");
        $guestLike->assertStatus(401);

        // 3. Like as logged in user
        $likeRes = $this->actingAs($user)->postJson("/api/blogs/{$blog->slug}/like");
        $likeRes->assertStatus(200)
            ->assertJson(['liked' => true, 'likes_count' => 1]);

        // Toggle like off
        $unlikeRes = $this->actingAs($user)->postJson("/api/blogs/{$blog->slug}/like");
        $unlikeRes->assertStatus(200)
            ->assertJson(['liked' => false, 'likes_count' => 0]);

        // 4. Store comment
        $commentRes = $this->actingAs($user)->postJson("/api/blogs/{$blog->slug}/comments", [
            'content' => 'What a lovely luxury community! Can not wait to visit.',
        ]);
        $commentRes->assertStatus(201)
            ->assertJsonPath('comments_count', 1);

        // 5. Get comments
        $getComments = $this->getJson("/api/blogs/{$blog->slug}/comments");
        $getComments->assertStatus(200)
            ->assertJsonFragment(['content' => 'What a lovely luxury community! Can not wait to visit.']);
    }

    public function test_admin_dashboard_stats_and_password_change(): void
    {
        $admin = User::create([
            'name' => 'Admin Test',
            'email' => 'admin_test_'.time().'@studiopointe.com',
            'password' => Hash::make('old_password123'),
            'is_admin' => true,
        ]);

        // 1. Dashboard stats
        $statsRes = $this->actingAs($admin)->getJson('/api/admin/dashboard-stats');
        $statsRes->assertStatus(200)
            ->assertJsonStructure([
                'totals' => ['blogs', 'published', 'scheduled', 'draft', 'views', 'likes', 'comments', 'emails'],
                'engagement_trend',
                'category_distribution',
                'status_distribution',
            ]);

        // 2. Change password
        $changeRes = $this->actingAs($admin)->postJson('/api/admin/change-password', [
            'current_password' => 'old_password123',
            'password' => 'new_password123',
            'password_confirmation' => 'new_password123',
        ]);

        $changeRes->assertStatus(200)
            ->assertJson(['message' => 'Password updated successfully.']);

        // Verify new password works
        $admin->refresh();
        $this->assertTrue(Hash::check('new_password123', $admin->password));
    }

    public function test_manage_blogs_returns_real_views_likes_comments_counts(): void
    {
        $admin = User::create([
            'name' => 'Admin Blog Test',
            'email' => 'admin_blog_'.time().'@studiopointe.com',
            'password' => Hash::make('password123'),
            'is_admin' => true,
        ]);

        $blog = Blog::create([
            'title' => 'Count Test Blog',
            'slug' => 'count-test-blog-'.time(),
            'category' => 'lifestyle',
            'excerpt' => 'Excerpt',
            'content' => '<p>Content</p>',
            'status' => 'published',
            'published_at' => now(),
        ]);

        // Add 2 views, 1 like, 1 comment
        $blog->views()->create(['ip_address' => '127.0.0.1']);
        $blog->views()->create(['ip_address' => '127.0.0.2']);
        $blog->likes()->create(['user_id' => $admin->id]);
        $blog->comments()->create([
            'user_id' => $admin->id,
            'content' => 'Test comment count',
            'is_approved' => true,
        ]);

        $res = $this->actingAs($admin)->getJson('/api/admin/blogs');
        $res->assertStatus(200);

        $data = $res->json('data');
        $target = collect($data)->firstWhere('id', $blog->id);

        $this->assertNotNull($target);
        $this->assertEquals(2, $target['views_count']);
        $this->assertEquals(1, $target['likes_count']);
        $this->assertEquals(1, $target['comments_count']);
    }

    public function test_admin_can_manage_email_recipients(): void
    {
        $admin = User::create([
            'name' => 'Admin Recipient Test',
            'email' => 'admin_rec_'.time().'@studiopointe.com',
            'password' => Hash::make('password123'),
            'is_admin' => true,
        ]);

        // 1. Create recipient
        $createRes = $this->actingAs($admin)->postJson('/api/admin/email-recipients', [
            'name' => 'John Manager',
            'email' => 'manager@studiopointe.com',
            'role' => 'Management',
            'is_active' => true,
            'receive_all_inquiries' => true,
            'notes' => 'Primary point of contact',
        ]);

        $createRes->assertStatus(201)
            ->assertJsonPath('recipient.email', 'manager@studiopointe.com');

        $recipientId = $createRes->json('recipient.id');

        // 2. List recipients
        $listRes = $this->actingAs($admin)->getJson('/api/admin/email-recipients');
        $listRes->assertStatus(200)
            ->assertJsonPath('total', 1);

        // 3. Edit who receives mail (update recipient)
        $updateRes = $this->actingAs($admin)->putJson("/api/admin/email-recipients/{$recipientId}", [
            'name' => 'Updated Manager Name',
            'email' => 'newmanager@studiopointe.com',
            'role' => 'Senior Management',
            'is_active' => true,
            'receive_all_inquiries' => false,
            'notes' => 'Updated recipient notes',
        ]);

        $updateRes->assertStatus(200)
            ->assertJsonPath('recipient.email', 'newmanager@studiopointe.com')
            ->assertJsonPath('recipient.name', 'Updated Manager Name');

        // 4. Toggle active status
        $toggleRes = $this->actingAs($admin)->patchJson("/api/admin/email-recipients/{$recipientId}/toggle");
        $toggleRes->assertStatus(200)
            ->assertJsonPath('recipient.is_active', false);

        // 5. Delete recipient
        $deleteRes = $this->actingAs($admin)->deleteJson("/api/admin/email-recipients/{$recipientId}");
        $deleteRes->assertStatus(200)
            ->assertJson(['message' => 'Recipient removed successfully.']);
    }

    public function test_inquiry_sends_to_active_recipients_and_can_be_resent(): void
    {
        Mail::fake();

        EmailRecipient::create([
            'name' => 'Notification Lead',
            'email' => 'lead@studiopointe.com',
            'role' => 'Leasing',
            'is_active' => true,
            'receive_all_inquiries' => true,
        ]);

        $inquiryRes = $this->postJson('/api/inquiries', [
            'name' => 'Jane Resident',
            'email' => 'jane@example.com',
            'phone' => '8185559999',
            'subject' => 'Penthouse Inquiry',
            'message' => 'Interested in 2-bedroom units.',
        ]);

        $inquiryRes->assertStatus(201)
            ->assertJson(['success' => true, 'notification_status' => 'sent']);

        $history = EmailHistory::latest()->first();
        $this->assertEquals('sent', $history->delivery_status);
        $this->assertEquals('lead@studiopointe.com', $history->recipient_emails);

        // Test admin resend
        $admin = User::create([
            'name' => 'Admin Resend',
            'email' => 'admin_resend_'.time().'@studiopointe.com',
            'password' => Hash::make('password123'),
            'is_admin' => true,
        ]);

        $resendRes = $this->actingAs($admin)->postJson("/api/admin/email-history/{$history->id}/resend");
        $resendRes->assertStatus(200)
            ->assertJson(['success' => true]);
    }

    public function test_blog_featured_image_url_accessor(): void
    {
        $blog = Blog::create([
            'title' => 'Image Test '.time(),
            'slug' => 'image-test-'.time(),
            'category' => 'lifestyle',
            'excerpt' => 'Excerpt',
            'content' => '<p>Content</p>',
            'featured_image' => 'blogs/sample.png',
            'status' => 'published',
            'published_at' => now(),
        ]);

        $this->assertStringContainsString('/storage/blogs/sample.png', $blog->featured_image_url);

        $externalBlog = Blog::create([
            'title' => 'External Image '.time(),
            'slug' => 'external-image-'.time(),
            'content' => '<p>Content</p>',
            'featured_image' => 'https://example.com/images/hero.jpg',
            'status' => 'published',
            'published_at' => now(),
        ]);

        $this->assertSame('https://example.com/images/hero.jpg', $externalBlog->featured_image_url);

        $response = $this->getJson('/api/blogs');
        $response->assertStatus(200)
            ->assertJsonFragment(['featured_image_url' => $externalBlog->featured_image_url])
            ->assertJsonFragment(['featured_image_url' => $blog->featured_image_url]);
    }
}
