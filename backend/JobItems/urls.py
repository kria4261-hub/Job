from django.urls import path
from . views import listJob, detailJob

urlpatterns=[
    path('', listJob.as_view(), name='job-list'),
    path('job/<int:pk>/', detailJob.as_view(), name='job-detail'),
]