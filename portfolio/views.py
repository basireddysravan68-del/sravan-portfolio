from django.conf import settings
from django.shortcuts import render

from .models import Education, Experience, Project, SkillGroup


def index(request):
    context = {
        "projects": Project.objects.all(),
        "experiences": Experience.objects.all(),
        "skill_groups": SkillGroup.objects.all(),
        "educations": Education.objects.all(),
        "contact_email": settings.CONTACT_EMAIL,
        "linkedin_url": settings.LINKEDIN_URL,
        "github_url": settings.GITHUB_URL,
    }
    return render(request, "portfolio/index.html", context)
