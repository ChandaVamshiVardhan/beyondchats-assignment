<?php

namespace App\Console\Commands;

use App\Models\Article;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Symfony\Component\DomCrawler\Crawler;

class ScrapeArticles extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'scrape:articles {--count=5 : Number of articles to scrape}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Scrape the 5 oldest articles from BeyondChats blog';

    /**
     * The base URL for BeyondChats blog.
     */
    private const BASE_URL = 'https://beyondchats.com/blogs/';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $count = (int) $this->option('count');
        $this->info("Starting to scrape {$count} oldest articles from BeyondChats blog...");

        try {
            // First, find the last page
            $lastPage = $this->findLastPage();
            $this->info("Found {$lastPage} pages of articles.");

            // Collect article URLs from the last pages
            $articleUrls = $this->collectArticleUrls($lastPage, $count);
            $this->info("Found " . count($articleUrls) . " article URLs to scrape.");

            // Scrape each article
            $bar = $this->output->createProgressBar(count($articleUrls));
            $bar->start();

            foreach ($articleUrls as $url) {
                $this->scrapeAndSaveArticle($url);
                $bar->advance();
            }

            $bar->finish();
            $this->newLine(2);
            $this->info("Successfully scraped " . count($articleUrls) . " articles!");

            return Command::SUCCESS;
        } catch (\Exception $e) {
            $this->error("Error: " . $e->getMessage());
            return Command::FAILURE;
        }
    }

    /**
     * Find the last page number of the blog.
     */
    private function findLastPage(): int
    {
        $response = Http::get(self::BASE_URL);
        $crawler = new Crawler($response->body());

        // Look for pagination links
        $lastPageLink = $crawler->filter('nav a')->last();
        
        if ($lastPageLink->count() > 0) {
            $href = $lastPageLink->attr('href');
            if (preg_match('/page\/(\d+)/', $href, $matches)) {
                return (int) $matches[1];
            }
        }

        return 1;
    }

    /**
     * Collect article URLs from the last pages.
     */
    private function collectArticleUrls(int $lastPage, int $count): array
    {
        $urls = [];
        $currentPage = $lastPage;

        while (count($urls) < $count && $currentPage >= 1) {
            $pageUrl = $currentPage === 1 
                ? self::BASE_URL 
                : self::BASE_URL . "page/{$currentPage}/";

            $this->info("Fetching page {$currentPage}...");
            $response = Http::get($pageUrl);
            $crawler = new Crawler($response->body());

            // Find all article links
            $crawler->filter('article a')->each(function (Crawler $node) use (&$urls, $count) {
                if (count($urls) >= $count) {
                    return;
                }

                $href = $node->attr('href');
                if ($href && 
                    str_contains($href, '/blogs/') && 
                    !str_contains($href, '/page/') &&
                    !str_contains($href, '/tag/') &&
                    !str_contains($href, '/category/') &&
                    !str_contains($href, '/author/') &&
                    !in_array($href, $urls)) {
                    $urls[] = $href;
                }
            });

            $currentPage--;
        }

        // Return oldest first (reverse the array since we collected from last page)
        return array_slice($urls, 0, $count);
    }

    /**
     * Scrape and save a single article.
     */
    private function scrapeAndSaveArticle(string $url): void
    {
        $response = Http::get($url);
        $crawler = new Crawler($response->body());

        // Extract article data
        $title = $this->extractText($crawler, 'h1');
        $excerpt = $this->extractText($crawler, 'h2');
        $author = $this->extractText($crawler, '.author a, [class*="author"] a');
        $publishedAt = $this->extractDate($crawler);
        $featuredImage = $this->extractImage($crawler);
        $content = $this->extractContent($crawler);
        $tags = $this->extractTags($crawler);

        // Generate slug
        $slug = Str::slug($title);
        $originalSlug = $slug;
        $counter = 1;
        while (Article::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        // Save to database
        Article::updateOrCreate(
            ['source_url' => $url],
            [
                'title' => $title,
                'slug' => $slug,
                'excerpt' => $excerpt,
                'content' => $content,
                'author' => $author,
                'published_at' => $publishedAt,
                'featured_image' => $featuredImage,
                'tags' => $tags,
                'is_original' => true,
            ]
        );
    }

    /**
     * Extract text from a selector.
     */
    private function extractText(Crawler $crawler, string $selector): ?string
    {
        try {
            $node = $crawler->filter($selector)->first();
            return $node->count() > 0 ? trim($node->text()) : null;
        } catch (\Exception $e) {
            return null;
        }
    }

    /**
     * Extract the publication date.
     */
    private function extractDate(Crawler $crawler): ?\DateTime
    {
        try {
            $timeNode = $crawler->filter('time')->first();
            if ($timeNode->count() > 0) {
                $dateStr = $timeNode->attr('datetime') ?? $timeNode->text();
                return new \DateTime($dateStr);
            }
        } catch (\Exception $e) {
            // Fall through
        }
        return null;
    }

    /**
     * Extract the featured image URL.
     */
    private function extractImage(Crawler $crawler): ?string
    {
        try {
            $imgNode = $crawler->filter('article img, .post-content img, main img')->first();
            return $imgNode->count() > 0 ? $imgNode->attr('src') : null;
        } catch (\Exception $e) {
            return null;
        }
    }

    /**
     * Extract the main content.
     */
    private function extractContent(Crawler $crawler): string
    {
        try {
            $contentNode = $crawler->filter('article .entry-content, .post-content, article > div > div');
            
            if ($contentNode->count() > 0) {
                $html = $contentNode->first()->html();
                // Clean up the HTML
                $html = preg_replace('/<script\b[^>]*>(.*?)<\/script>/is', '', $html);
                $html = preg_replace('/<style\b[^>]*>(.*?)<\/style>/is', '', $html);
                return trim($html);
            }
        } catch (\Exception $e) {
            // Fall through
        }

        // Fallback: extract all paragraphs
        $paragraphs = [];
        $crawler->filter('article p, main p')->each(function (Crawler $node) use (&$paragraphs) {
            $text = trim($node->text());
            if (!empty($text) && strlen($text) > 50) {
                $paragraphs[] = '<p>' . $text . '</p>';
            }
        });

        return implode("\n", $paragraphs);
    }

    /**
     * Extract tags from the article.
     */
    private function extractTags(Crawler $crawler): array
    {
        $tags = [];
        
        try {
            $crawler->filter('a[href*="/tag/"], .tags a, [class*="tag"] a')->each(function (Crawler $node) use (&$tags) {
                $tag = trim($node->text());
                $tag = str_replace('#', '', $tag);
                if (!empty($tag) && !in_array($tag, $tags)) {
                    $tags[] = $tag;
                }
            });
        } catch (\Exception $e) {
            // Return empty array
        }

        return $tags;
    }
}


