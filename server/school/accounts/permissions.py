from rest_framework.permissions import BasePermission
from firebase_admin import auth as firebase_auth
from django.contrib.auth.models import User

class FirebaseAuthenticated(BasePermission):
    def has_permission(self, request, view):
        auth_header = request.headers.get("Authorization")
        if not auth_header or " " not in auth_header:
            return False

        try:
            token = auth_header.split(" ")[1]
            decoded_token = firebase_auth.verify_id_token(token)
            uid = decoded_token.get("uid")

            # Get the corresponding Django user
            user = User.objects.get(username=uid)
            
            # Attach the Django user to request
            request.user = user
            request.firebase_user = decoded_token  # optional if you still want Firebase info

            return True

        except (firebase_auth.InvalidIdTokenError, User.DoesNotExist):
            return False