# AniStream

## Current State
New project. No existing files.

## Requested Changes (Diff)

### Add
- Full anime streaming and download platform
- Admin authentication (role-based: admin vs visitor)
- Admin dashboard: upload anime series (title, description, cover image, genre, year), add episodes (title, video file, episode number, season)
- Public library: browse all anime series with cover art, search/filter by genre
- Anime detail page: show series info, episode list
- Episode player: stream video in browser, download button
- Blob storage for video files and cover images

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Select authorization + blob-storage components
2. Generate Motoko backend with anime series/episode data models, CRUD operations, role-based admin access
3. Build React frontend with dark anime-themed UI:
   - Public: home/browse, anime detail, video player with download
   - Admin: login, dashboard, upload forms for series and episodes
