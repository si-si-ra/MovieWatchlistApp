from rest_framework import viewsets, filters
from .models import Movie
from .serializers import MovieSerializer


class MovieViewSet(viewsets.ModelViewSet):
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'genre']

    def get_queryset(self):
        qs = super().get_queryset()
        watched = self.request.query_params.get('watched')
        favorite = self.request.query_params.get('favorite')
        if watched is not None:
            qs = qs.filter(watched=watched.lower() == 'true')
        if favorite is not None:
            qs = qs.filter(favorite=favorite.lower() == 'true')
        return qs
