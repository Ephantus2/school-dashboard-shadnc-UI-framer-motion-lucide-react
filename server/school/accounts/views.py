from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from firebase_admin import auth as firebase_auth

class FirebaseLoginView(APIView):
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
            
            return Response(
                {
                    "message": "User authenticated",
                    "uid": uid,
                    "email": user.email,
                    "created": created
                }
            )
        
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_401_UNAUTHORIZED)