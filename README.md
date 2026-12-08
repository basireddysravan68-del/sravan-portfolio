# Durga Sravan Kumar Reddy Basireddy Portfolio (Django)

## Setup
    python -m venv venv
    source venv/bin/activate        # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py loaddata portfolio/fixtures/portfolio_data.json
    python manage.py createsuperuser
    python manage.py runserver

Open http://127.0.0.1:8000/ for the site and http://127.0.0.1:8000/admin/ to edit projects, experience, skills and education.

## Editing content
Projects, experience, skills and education are stored in the database, so you can change them in the admin without touching code. Skills and tech stacks are comma-separated. Experience highlights go one per line.

## Changing photo or contact links
- Replace `portfolio/static/portfolio/img/photo.jpg`.
- Update the email, LinkedIn and GitHub URLs in `sravan_site/settings.py`.

## Before deploying
Set `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0` and `DJANGO_ALLOWED_HOSTS`, and run `python manage.py collectstatic`.
