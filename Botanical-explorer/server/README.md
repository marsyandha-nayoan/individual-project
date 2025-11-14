GBIF API: https://www.gbif.org/developer/summary
- Gemini API: https://ai.google.dev/docs
- React Leaflet: https://react-leaflet.js.org/

API DOCs
POST /auth/register
req-body:
{
  "username": "string",
  "email": "string",
  "password": "string"
}


res(201 - ok):
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "string",
    "email": "string"
  }
}


res(400 - bad request):
{
  "message": "Username, email, and password are required"
}


POST /auth/login
req-body:
{
  "email": "string",
  "password": "string"
}


res(200 - ok):
{
  "message": "Login successful",
  "access_token": "token",
  "user": {
    "id": 1,
    "username": "string",
    "email": "string"
  }
}


res(400 - bad request):
{
  "message": "Email and password are required"
}


res(401 - unauthorized):
{
  "message": "Invalid email or password"
}


POST /auth/google
req-body:
{
  "token": "string"
}

res(200 - ok):
{
  "message": "Google login successful",
  "access_token": "token",
  "user": {
    "id": 1,
    "username": "string",
    "email": "string"
  }
}


res(400 - bad request):
{
  "message": "Google token is required"
}



Flower Routes
GET /flowers/search
query-params:
{
  "q": "string (optional)",
  "limit": "integer (optional, default 20)",
  "offset": "integer (optional, default 0)"
}


res(200 - ok):
{
  "count": 100,
  "offset": 0,
  "limit": 20,
  "endOfRecords": false,
  "results": [
    {
      "id": 123,
      "scientificName": "Rosa gallica",
      "commonName": "Rose",
      "kingdom": "Plantae",
      "phylum": "Magnoliophyta",
      "class": "Magnoliopsida",
      "order": "Rosales",
      "family": "Rosaceae",
      "genus": "Rosa",
      "species": "Rosa gallica",
      "taxonomicStatus": "ACCEPTED",
      "imageUrl": "https://source.unsplash.com/400x300/?Rosa"
    }
  ]
}


GET /flowers/popular
res(200 - ok):
{
  "results": [
    {
      "id": 3003771,
      "scientificName": "Rosa",
      "commonName": "Rose",
      "family": "Rosaceae",
      "kingdom": "Plantae",
      "imageUrl": "https://source.unsplash.com/400x300/?Rose"
    }
  ]
}


GET /flowers/:id
res(200 - ok):
{
  "id": 123,
  "scientificName": "Rosa gallica",
  "commonName": "Rose",
  "kingdom": "Plantae",
  "phylum": "Magnoliophyta",
  "class": "Magnoliopsida",
  "order": "Rosales",
  "family": "Rosaceae",
  "genus": "Rosa",
  "species": "Rosa gallica",
  "taxonomicStatus": "ACCEPTED",
  "description": "No description available",
  "vernacularNames": [{"language": "en", "vernacularName": "Rose"}],
  "occurrences": [{"lat": 48.8566, "lng": 2.3522, "country": "France", "locality": "Paris"}],
  "imageUrl": "https://source.unsplash.com/800x600/?Rosa"
}


res(404 - not found):
{
  "message": "Flower not found"
}

Favorite Routes (authentication required)

GET /favorites
res(200 - ok):
{
  "favorites": [
    {
      "flowerId": 123,
      "flowerName": "Rose",
      "scientificName": "Rosa gallica",
      "family": "Rosaceae",
      "kingdom": "Plantae",
      "imageUrl": "https://source.unsplash.com/800x600/?Rosa"
    }
  ]
}


POST /favorites
req-body:
{
  "flowerId": 123,
  "flowerName": "Rose (optional)",
  "scientificName": "Rosa gallica (optional)",
  "family": "Rosaceae (optional)",
  "kingdom": "Plantae (optional)",
  "imageUrl": "url (optional)"
}


res(201 - ok):
{
  "message": "Flower added to favorites",
  "favorite": {
    "flowerId": 123,
    "flowerName": "Rose",
    "scientificName": "Rosa gallica",
    "family": "Rosaceae",
    "kingdom": "Plantae",
    "imageUrl": "https://source.unsplash.com/800x600/?Rosa"
  }
}


res(400 - bad request):
{
  "message": "flowerId is required"
}


DELETE /favorites/:flowerId
res(200 - ok):
{
  "message": "Flower removed from favorites"
}


res(404 - not found):
{
  "message": "Favorite flower not found"
}


GET /favorites/check/:flowerId
res(200 - ok):
{
  "isFavorited": true,
  "favorite": {
    "flowerId": 123,
    "flowerName": "Rose"
  }
}

AI Routes (authentication required)

GET /ai/check
res(200 - ok):
{
  "canRequest": true,
  "lastRequest": null
}


POST /ai/recommend
req-body:
{
  "mood": "string"
}


res(200 - ok):
{
  "message": "Flower recommendation generated successfully",
  "data": {
    "flowerName": "Rose",
    "scientificName": "Rosa gallica",
    "meaning": "Love and passion",
    "description": "A poetic and beautiful description...",
    "mood": "happy",
    "family": "Rosaceae",
    "kingdom": "Plantae",
    "gbifId": 123
  }
}


res(400 - bad request):
{
  "message": "Mood is required"
}


res(400 - bad request if already requested today):
{
  "message": "You have already requested today"
}


GET /ai/history
res(200 - ok):
{
  "history": [
    {
      "flowerName": "Rose",
      "flowerMeaning": "Love and passion",
      "description": "...",
      "mood": "happy",
      "requestDate": "2025-11-14"
    }
  ]
}

