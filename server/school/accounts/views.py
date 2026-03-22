from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from firebase_admin import auth as firebase_auth
from .models import UserProfile
from rest_framework.permissions import AllowAny

class FirebaseLoginView(APIView):
    permission_classes=[AllowAny]
    def post(self, request):
        token = request.data.get("token")
        
        if not token:
            return Response({"error": "No token provided"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            decoded_token = firebase_auth.verify_id_token(token)
            
            uid = decoded_token.get("uid")
            email = decoded_token.get("email", "")
            
            user, created = User.objects.get_or_create(
                username=uid,
                defaults={"email": email}
            )
            
            profile, _ = UserProfile.objects.get_or_create(user=user)
            
            
            return Response({
                "uid": uid,
                "email": user.email,
                "profile": {
                    "course": profile.course,
                    "university": profile.university,
                    "level": profile.level,
                    "bio": profile.bio
                },
                "created": created
            })
        
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_401_UNAUTHORIZED)
        
        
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
        