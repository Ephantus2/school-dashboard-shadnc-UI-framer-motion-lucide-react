from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from firebase_admin import auth as firebase_auth
from accounts.models import UserProfile
from .serializers import UserProfileSerializer
from accounts.permissions import FirebaseAuthenticated

class UpdateProfileView(APIView):
    def post(self, request):
        token = request.headers.get("Authorization").split(" ")[1]
        
        decoded_token = firebase_auth.verify_id_token(token)
        uid = decoded_token.get("uid")
        
        user = User.objects.get(username=uid)
        profile = UserProfile.objects.get(user=user)
        
        profile.course = request.data.get("course", profile.course)
        profile.university = request.data.get("university", profile.university)
        profile.level = request.data.get("level", profile.level)
        profile.bio = request.data.get("bio", profile.bio)

        profile.save()

        return Response({"message": "Profile updated"})
    

class GetUserProfileView(APIView):
    permission_classes = [FirebaseAuthenticated]
    def get(self, request):
        
        user = request.user
        print(user)

        profile = UserProfile.objects.get(user=user)
        print(profile)
        
        serializers = UserProfileSerializer(profile)
        
        return Response(
            serializers.data, status=status.HTTP_200_OK
        )