from django.contrib import admin
from .models import RegistroCivilIdentificacion

@admin.register(RegistroCivilIdentificacion)
class RegistroCivilIdentificacionAdmin(admin.ModelAdmin):
    list_display = ("id", "identificacion", "nombres", "clase", "fecha_creacion")
    search_fields = ("identificacion", "nombres", "clase")
    list_filter = ("clase",)
