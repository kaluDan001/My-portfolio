from django.contrib import admin
from .models import Project
from .models import Project_backend, Service, Project_sofware

# Register your models here.
admin.site.register(Project) 
admin.site.register(Project_backend)
admin.site.register(Service)
admin.site.register(Project_sofware)
