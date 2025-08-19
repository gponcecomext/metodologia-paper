from rest_framework import viewsets, mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import RegistroCivilIdentificacion
from .serializers import RegistroCivilIdentificacionSerializer

class RegistroCivilIdentificacionViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """
    CRUD de registro_civil_identificacion y consultas por query params
    """
    queryset = RegistroCivilIdentificacion.objects.all()
    serializer_class = RegistroCivilIdentificacionSerializer

    def get_queryset(self):
        qs = super().get_queryset()

        # filtros de consulta SOLO sobre este modelo
        identificacion = self.request.query_params.get("identificacion")
        nombres = self.request.query_params.get("nombres")
        clase = self.request.query_params.get("clase")

        if identificacion:
            qs = qs.filter(identificacion=identificacion)
        if nombres:
            qs = qs.filter(nombres__icontains=nombres)
        if clase:
            qs = qs.filter(clase=clase)

        return qs

    @action(detail=False, methods=["get"], url_path="por-identificacion")
    def por_identificacion(self, request):
        """
        Consulta específica por ?q=<identificacion> (atajo).
        Devuelve 404 si no existe.
        """
        q = request.query_params.get("q")
        if not q:
            return Response(
                {"detail": "Falta el parámetro q"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            obj = RegistroCivilIdentificacion.objects.get(identificacion=q)
        except RegistroCivilIdentificacion.DoesNotExist:
            return Response({"detail": "No encontrado"}, status=404)

        return Response(self.get_serializer(obj).data)
