<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    /**
     * Display a listing of all articles.
     * 
     * @param Request $request
     * @return JsonResponse
     */
    public function index(Request $request): JsonResponse
    {
        $query = Article::query();

        // Filter by type (original or updated)
        if ($request->has('type')) {
            if ($request->type === 'original') {
                $query->originals();
            } elseif ($request->type === 'updated') {
                $query->updated();
            }
        }

        // Search by title
        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        // Order by
        $orderBy = $request->get('order_by', 'published_at');
        $orderDir = $request->get('order_dir', 'desc');
        $query->orderBy($orderBy, $orderDir);

        // Paginate
        $perPage = $request->get('per_page', 10);
        $articles = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $articles,
            'message' => 'Articles retrieved successfully'
        ]);
    }

    /**
     * Store a newly created article.
     * 
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'author' => 'nullable|string|max:100',
            'published_at' => 'nullable|date',
            'source_url' => 'nullable|url',
            'featured_image' => 'nullable|url',
            'tags' => 'nullable|array',
            'is_original' => 'nullable|boolean',
            'parent_id' => 'nullable|exists:articles,id',
        ]);

        // Generate slug from title
        $validated['slug'] = Str::slug($validated['title']);
        
        // Ensure unique slug
        $originalSlug = $validated['slug'];
        $counter = 1;
        while (Article::where('slug', $validated['slug'])->exists()) {
            $validated['slug'] = $originalSlug . '-' . $counter;
            $counter++;
        }

        // Set default values
        $validated['is_original'] = $validated['is_original'] ?? true;
        $validated['published_at'] = $validated['published_at'] ?? now();

        $article = Article::create($validated);

        return response()->json([
            'success' => true,
            'data' => $article,
            'message' => 'Article created successfully'
        ], 201);
    }

    /**
     * Display the specified article.
     * 
     * @param Article $article
     * @return JsonResponse
     */
    public function show(Article $article): JsonResponse
    {
        // Load relationships
        $article->load(['parent', 'updatedVersions']);

        return response()->json([
            'success' => true,
            'data' => $article,
            'message' => 'Article retrieved successfully'
        ]);
    }

    /**
     * Update the specified article.
     * 
     * @param Request $request
     * @param Article $article
     * @return JsonResponse
     */
    public function update(Request $request, Article $article): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'excerpt' => 'nullable|string',
            'author' => 'nullable|string|max:100',
            'published_at' => 'nullable|date',
            'source_url' => 'nullable|url',
            'featured_image' => 'nullable|url',
            'tags' => 'nullable|array',
            'is_original' => 'nullable|boolean',
            'parent_id' => 'nullable|exists:articles,id',
        ]);

        // Update slug if title changed
        if (isset($validated['title']) && $validated['title'] !== $article->title) {
            $validated['slug'] = Str::slug($validated['title']);
            
            // Ensure unique slug (excluding current article)
            $originalSlug = $validated['slug'];
            $counter = 1;
            while (Article::where('slug', $validated['slug'])->where('id', '!=', $article->id)->exists()) {
                $validated['slug'] = $originalSlug . '-' . $counter;
                $counter++;
            }
        }

        $article->update($validated);

        return response()->json([
            'success' => true,
            'data' => $article,
            'message' => 'Article updated successfully'
        ]);
    }

    /**
     * Remove the specified article.
     * 
     * @param Article $article
     * @return JsonResponse
     */
    public function destroy(Article $article): JsonResponse
    {
        $article->delete();

        return response()->json([
            'success' => true,
            'message' => 'Article deleted successfully'
        ]);
    }

    /**
     * Get the latest article (for NodeJS script).
     * 
     * @return JsonResponse
     */
    public function latest(): JsonResponse
    {
        $article = Article::originals()
            ->orderBy('created_at', 'desc')
            ->first();

        if (!$article) {
            return response()->json([
                'success' => false,
                'message' => 'No articles found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $article,
            'message' => 'Latest article retrieved successfully'
        ]);
    }

    /**
     * Get articles with their updated versions.
     * 
     * @return JsonResponse
     */
    public function withVersions(): JsonResponse
    {
        $articles = Article::originals()
            ->with('updatedVersions')
            ->orderBy('published_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $articles,
            'message' => 'Articles with versions retrieved successfully'
        ]);
    }
}


