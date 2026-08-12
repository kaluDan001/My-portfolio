from django.shortcuts import render,redirect
from .models import Project
from .models import Project_backend, Project_sofware
from .models import Service
from django.core.mail import send_mail
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib import messages

# Create your views here.
def home_page(request):
    project = Project.objects.all()
    project_backend = Project_backend.objects.all()
    project_software = Project_sofware.objects.all()

    services = Service.objects.all()

    if request.method == "POST":
        first_name = request.POST.get("first_name")
        last_name = request.POST.get("last_name")
        email = request.POST.get("email")
        message = request.POST.get("message")
        phone = request.POST.get("phone")

        full_message = f"""
First Name: {first_name}
Last Name: {last_name}
Email: {email}
Phone: {phone}
Message: {message}

        """

        send_mail(
            subject="New Portfolio Contact",
            message=full_message,
            from_email="kaludaniel1995@gmail.com",   # EMAIL_HOST_USER
            recipient_list=["kaludaniel1995@gmail.com"],  # your inbox
        )

    return render(request, "index.html",  { "project" : project, "project_backend" : project_backend, "services" : services, "project_software" : project_software})



    