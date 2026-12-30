from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import permissions
from rest_framework import status
from django.shortcuts import get_object_or_404
from . models import JobModel
from . serializers import JobSerializer

class listJob(APIView):
    premission_classes= [permissions.IsAuthenticated]

    def get(self, request):
        job= JobModel.objects.filter(owner=self.request.user)
        serializer= JobSerializer(job, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer= JobSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=self.request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status= status.HTTP_400_BAD_REQUEST)

class detailJob(APIView):
    permission_classes= [permissions.IsAuthenticated]

    def get(self, request, pk):
        job= get_object_or_404(JobModel, pk=pk)
        serializer= JobSerializer(job)
        return Response(serializer.data)

    def patch(self, request, pk):
        job= get_object_or_404(JobModel, pk=pk)
        serializer=JobSerializer(job, data= request.data, partial=True)
        if serializer.is_valid():
            serializer.save(owner=self.request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status= status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        job= get_object_or_404(JobModel, pk=pk)
        job.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

        
