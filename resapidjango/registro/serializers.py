from rest_framework import serializers
from .models import RegistroCivilIdentificacion

class RegistroCivilIdentificacionSerializer(serializers.ModelSerializer):
    class Meta:
        model = RegistroCivilIdentificacion
        fields = [
            "id",
            "fecha_creacion",
            "ultimo_cambio",
            "identificacion",
            "nombres",
            "clase",
            "itoken",
        ]
        read_only_fields = ["id", "fecha_creacion", "ultimo_cambio"]
