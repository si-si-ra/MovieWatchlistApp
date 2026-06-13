from django.db import models


class Movie(models.Model):
    title = models.CharField(max_length=200)
    genre = models.CharField(max_length=100)
    release_year = models.IntegerField()
    watched = models.BooleanField(default=False)
    favorite = models.BooleanField(default=False)
    rating = models.IntegerField(default=0)  # 0 = unrated, 1-5 stars
    poster_url = models.URLField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
