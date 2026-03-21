from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    course = models.CharField(max_length=100, blank=True)
    university = models.CharField(max_length=50, blank=True)
    level = models.CharField(max_length=50, blank=True)
    bio = models.TextField(blank=True)
    
    def __str__(self):
        return self.user.username