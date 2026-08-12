from django.db import models

# Create your models here.
class Project(models.Model):

   Image = models.ImageField()
   Title = models.CharField(max_length = 100)
   Description = models.TextField()
   Link = models.CharField(max_length = 100)
   technologies = models.CharField(max_length = 300, blank = True) 

   def __str__(self):
       return f"{self.Title}"




class Project_backend(models.Model):

   Image = models.ImageField()
   Title = models.CharField(max_length = 100)
   Description = models.TextField()
   Link = models.CharField(max_length = 100)
   technologies = models.CharField(max_length = 300, blank = True) 
   
   def __str__(self):
       return f"{self.Title}"


class Project_sofware(models.Model):

   Image = models.ImageField()
   Title = models.CharField(max_length = 100)
   Description = models.TextField()
   Link = models.URLField(max_length = 100, blank=True)
   whatsapp_link = models.URLField(max_length = 100, blank=True)
   technologies = models.CharField(max_length = 300, blank = True) 
   
   def __str__(self):
       return f"{self.Title}"



class Service(models.Model):

   Title = models.CharField(max_length = 100)
   Description = models.TextField()

   def __str__(self):
       return f"{self.Title}"

   
