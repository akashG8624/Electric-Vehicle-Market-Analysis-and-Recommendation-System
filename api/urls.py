from django.urls import path
from .views import predict_ev

urlpatterns = [
    path('predict/', predict_ev),
]