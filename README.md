# Movie Watchlist

A full-stack movie watchlist app built with React + Django REST Framework.

## Project Structure

```
movie-watchlist/
├── backend/          # Django REST API
│   ├── manage.py
│   ├── requirements.txt
│   ├── watchlist/    # Django project config
│   └── movies/       # Movies app (model, views, serializer)
└── frontend/         # React (Vite) app
    ├── package.json
    └── src/
        ├── pages/      # MovieList, AddMovie
        ├── components/ # MovieCard, SearchBar
        └── services/   # api.js (fetch wrapper)
```

## Quick Start

### 1. Backend (Django)

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser   # optional: admin access
python manage.py runserver
```

API runs at: http://localhost:8000/api/movies/

### 2. Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

App runs at: http://localhost:3000

## API Endpoints

| Method | Endpoint              | Description     |
|--------|-----------------------|-----------------|
| GET    | /api/movies/          | List all movies |
| POST   | /api/movies/          | Add a movie     |
| GET    | /api/movies/{id}/     | Movie detail    |
| PUT    | /api/movies/{id}/     | Full update     |
| PATCH  | /api/movies/{id}/     | Partial update  |
| DELETE | /api/movies/{id}/     | Delete movie    |

### Query Parameters

- `?search=inception` — filter by title or genre
- `?watched=true` / `?watched=false` — filter by watch status
- `?favorite=true` — filter favourites

## Features

- Add / Edit / Delete movies
- Mark as Watched / Unwatched
- Star rating (1–5)
- Favourite toggle
- Poster URL support
- Live search (debounced)
- Filter tabs: All / Unwatched / Watched / Faves
- Stats counter in header
- Django Admin panel at /admin/
