from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegistroCivilIdentificacionViewSet

router = DefaultRouter()
router.register(r"identificaciones", RegistroCivilIdentificacionViewSet, basename="identificaciones")

urlpatterns = [
    path("", include(router.urls)),
]
