<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'author',
        'published_at',
        'source_url',
        'featured_image',
        'tags',
        'is_original',
        'parent_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'published_at' => 'datetime',
        'tags' => 'array',
        'is_original' => 'boolean',
    ];

    /**
     * Get the parent article (original) if this is an updated version.
     */
    public function parent()
    {
        return $this->belongsTo(Article::class, 'parent_id');
    }

    /**
     * Get the updated versions of this article.
     */
    public function updatedVersions()
    {
        return $this->hasMany(Article::class, 'parent_id');
    }

    /**
     * Scope to get only original articles.
     */
    public function scopeOriginals($query)
    {
        return $query->where('is_original', true);
    }

    /**
     * Scope to get only updated versions.
     */
    public function scopeUpdated($query)
    {
        return $query->where('is_original', false);
    }

    /**
     * Get the latest version of this article.
     */
    public function getLatestVersion()
    {
        return $this->updatedVersions()->latest()->first() ?? $this;
    }
}


