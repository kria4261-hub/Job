from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, permissions

class LoginView(APIView):
    permission_classes= [permissions.IsAuthenticated]
    def get(self, request):
        return Response({'username': request.user.username, 'email':request.user.email})

from django.contrib.auth import get_user_model
from . serializers import registerSerializer


User= get_user_model()
class RegisterView(generics.CreateAPIView):
    queryset= User.objects.all()
    serializer_class= registerSerializer
    permission_classes =[permissions.AllowAny]
