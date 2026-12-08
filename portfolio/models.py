from django.db import models


def split_lines(text):
    return [line.strip() for line in text.splitlines() if line.strip()]


class Project(models.Model):
    title = models.CharField(max_length=120)
    period = models.CharField(max_length=60, blank=True)
    description = models.TextField()
    tech = models.CharField(max_length=255, help_text="Comma-separated, e.g. Django, MySQL, Bootstrap")
    github_url = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title

    @property
    def tech_list(self):
        return [item.strip() for item in self.tech.split(",") if item.strip()]


class Experience(models.Model):
    role = models.CharField(max_length=160)
    company = models.CharField(max_length=160)
    period = models.CharField(max_length=60)
    location = models.CharField(max_length=120, blank=True)
    highlights = models.TextField(help_text="One bullet per line")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "experience"

    def __str__(self):
        return f"{self.role} at {self.company}"

    @property
    def highlight_list(self):
        return split_lines(self.highlights)


class SkillGroup(models.Model):
    name = models.CharField(max_length=80)
    skills = models.CharField(max_length=500, help_text="Comma-separated skills")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name

    @property
    def skill_list(self):
        return [item.strip() for item in self.skills.split(",") if item.strip()]


class Education(models.Model):
    title = models.CharField(max_length=160)
    institution = models.CharField(max_length=160)
    period = models.CharField(max_length=60, blank=True)
    detail = models.CharField(max_length=120, blank=True, help_text="e.g. CGPA 8.0")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "education and certifications"

    def __str__(self):
        return self.title
