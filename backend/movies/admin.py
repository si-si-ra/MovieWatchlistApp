from django.contrib import admin
from .models import Movie

@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = ['title', 'genre', 'release_year', 'watched', 'favorite', 'rating']
    list_filter = ['watched', 'favorite', 'genre']
    search_fields = ['title']
