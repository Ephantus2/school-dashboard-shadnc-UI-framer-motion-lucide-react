from rest_framework.permissions import BasePermission
from firebase_admin import auth as firebase_auth

class FirebaseAuthenticated(BasePermission):
    def has_permission(self, request, view):
        auth_header = request.headers.get("Authorization")
        
        if not auth_header:
            return False
        
        try:
            token = auth_header.split(" ")[1]
            
            decoded_token = firebase_auth.verify_id_token(token)
            
            request.firebase_user = decoded_token
            
            return True
        
        except Exception:
            return False