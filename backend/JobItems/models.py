from django.db import models
from django.conf import settings
import datetime

class JobModel(models.Model):

    statusChoice=[
        ('Applied', 'Applied'),
        ('On Progress', 'On Progress'),
        ('Accepted', 'Accepted'),
        ('Rejected', 'Rejected'),
    ]
    title= models.CharField(max_length=200)
    desc= models.TextField()
    salary= models.CharField()
    date= models.DateField(default=datetime.date.today)
    note= models.TextField()
    status= models.CharField(choices=statusChoice, default='Applied')
    owner= models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return self.title