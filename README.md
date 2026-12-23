# ae0lis.github.io

My portfolio. It's a small Jekyll site with no theme and no plugins.

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Pushing to `main` deploys it through GitHub Actions.

## Where things are

- `_data/profile.yml`: the intro, links and skills on the home page
- `_projects/`: one Markdown file per project
- `assets/img/`, `assets/video/`: media

## Add a project

Copy an existing file in `_projects/`. The file name becomes the URL, so `_projects/my_board.md` ends up at `/projects/my_board/`. The home page, sitemap and `/llms.txt` all pick it up from there.

- `order` sets where it goes on the home page, lowest first.
- `image` is the big picture. `position` picks which part survives cropping, and `small` is an optional 1200px copy for phones.
- `facts` are the short claims. Give one a `proof` (the link text) and a `url` if there's something public to point to.
- `published: false` keeps a draft off the site.

Images and videos in a writeup:

```
{% include figure.html src="my-board.png" width="1200" height="800" alt="What it shows" caption="Optional" %}
{% include video.html name="my-demo" caption="Optional" %}
```

The video one expects `assets/video/my-demo.mp4` and `assets/img/my-demo-poster.jpg`. Strip the location data from photos before adding them!
