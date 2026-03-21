from django.urls import path
from .views import FirebaseLoginView, UpdateProfileView

urlpatterns = [
    path('firebase-login/', FirebaseLoginView.as_view()),
    path("update-profile/", UpdateProfileView.as_view()),
]