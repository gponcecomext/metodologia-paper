from django.db import models

class RegistroCivilIdentificacion(models.Model):
    # id se crea solo como AutoField por DEFAULT_AUTO_FIELD (definido en settings)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    ultimo_cambio  = models.DateTimeField(auto_now=True)

    identificacion = models.CharField(max_length=15, unique=True)
    nombres        = models.CharField(max_length=200)
    clase          = models.CharField(max_length=200)
    itoken         = models.CharField(max_length=100, null=True, blank=True)

    class Meta:
        db_table = "registro_civil_identificacion"
        ordering = ["-fecha_creacion"]

    def __str__(self):
        return f"{self.identificacion} - {self.nombres}"
