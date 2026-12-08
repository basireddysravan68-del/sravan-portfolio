from django.contrib import admin

from .models import Education, Experience, Project, SkillGroup


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "period", "order")
    list_editable = ("order",)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("role", "company", "period", "order")
    list_editable = ("order",)


@admin.register(SkillGroup)
class SkillGroupAdmin(admin.ModelAdmin):
    list_display = ("name", "order")
    list_editable = ("order",)


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ("title", "institution", "period", "order")
    list_editable = ("order",)
