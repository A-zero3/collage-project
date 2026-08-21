"""
DRF Serializers — field names mirror TypeScript types in mobile/src/types/index.ts exactly.
Uses plain Serializer (not ModelSerializer) since there are no models in Phase 1.
Phase 2: switch to ModelSerializer once Django models are added.
"""

from rest_framework import serializers


class StopSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    name_ne = serializers.CharField()
    lat = serializers.FloatField()
    lng = serializers.FloatField()
    sequence = serializers.IntegerField()


class RouteSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    name_ne = serializers.CharField()
    description = serializers.CharField()
    description_ne = serializers.CharField()
    stops = StopSerializer(many=True)
    fare_npr = serializers.IntegerField()
    color = serializers.CharField()


class VehicleSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    plate = serializers.CharField()
    route_id = serializers.IntegerField()
    lat = serializers.FloatField()
    lng = serializers.FloatField()
    bearing = serializers.FloatField()
    speed_kmh = serializers.FloatField()
    eta_seconds = serializers.IntegerField()
    status = serializers.ChoiceField(choices=["on_route", "stopped", "off_duty"])


class TrafficSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    category = serializers.ChoiceField(
        choices=["congestion", "accident", "road_damage", "construction", "flooding"]
    )
    description = serializers.CharField()
    description_ne = serializers.CharField()
    lat = serializers.FloatField()
    lng = serializers.FloatField()
    severity = serializers.ChoiceField(choices=["low", "medium", "high"])
    reported_at = serializers.CharField()


class ReportSerializer(serializers.Serializer):
    id = serializers.CharField()
    user_id = serializers.CharField()
    category = serializers.ChoiceField(
        choices=["congestion", "accident", "road_damage", "construction", "flooding"]
    )
    description = serializers.CharField(allow_blank=True)
    description_ne = serializers.CharField(allow_blank=True, required=False, default="")
    lat = serializers.FloatField()
    lng = serializers.FloatField()
    status = serializers.ChoiceField(choices=["pending", "verified", "rejected"])
    created_at = serializers.CharField()
    photo_url = serializers.CharField(allow_null=True, required=False)


class CreateReportSerializer(serializers.Serializer):
    """Input-only serializer for POST /api/reports/"""
    user_id = serializers.CharField(required=False, default="mock_user")
    category = serializers.ChoiceField(
        choices=["congestion", "accident", "road_damage", "construction", "flooding"]
    )
    description = serializers.CharField(allow_blank=True)
    description_ne = serializers.CharField(allow_blank=True, required=False, default="")
    lat = serializers.FloatField()
    lng = serializers.FloatField()
    photo_url = serializers.CharField(allow_null=True, required=False, default=None)

class EventUserSerializer(serializers.Serializer):
    id = serializers.CharField()
    full_name = serializers.CharField()
    photo_url = serializers.URLField(allow_null=True)

class EventSerializer(serializers.Serializer):
    id = serializers.CharField()
    user = EventUserSerializer()
    category = serializers.CharField()
    title = serializers.CharField()
    description = serializers.CharField()
    image_url = serializers.URLField(allow_null=True)
    likes = serializers.IntegerField()
    comments_count = serializers.IntegerField()
    created_at = serializers.DateTimeField()
    is_urgent = serializers.BooleanField(default=False)
