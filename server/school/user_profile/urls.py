from django.urls import path
from .views import  UpdateProfileView, GetUserProfileView

urlpatterns = [
    path("update-profile/", UpdateProfileView.as_view()),
    path("myprofile/", GetUserProfileView.as_view())
]