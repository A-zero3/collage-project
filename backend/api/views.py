"""
DRF Views — all 7 mock endpoints. No ORM, no DB.
Phase 2: replace mock_data calls with queryset operations.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from . import mock_data as md
from .serializers import (
    RouteSerializer,
    VehicleSerializer,
    TrafficSerializer,
    ReportSerializer,
    CreateReportSerializer,
    EventSerializer,
)


class RouteListView(APIView):
    """GET /api/routes/?query=<str>"""

    def get(self, request):
        query = request.query_params.get("query", "").lower().strip()
        routes = md.ROUTES
        if query:
            routes = [
                r for r in routes
                if query in r["name"].lower() or query in r["name_ne"].lower()
                or any(query in s["name"].lower() or query in s["name_ne"].lower() for s in r["stops"])
            ]
        serializer = RouteSerializer(routes, many=True)
        return Response(serializer.data)


class RouteDetailView(APIView):
    """GET /api/routes/{id}/"""

    def get(self, request, route_id: int):
        route = md.ROUTES_BY_ID.get(route_id)
        if route is None:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)
        serializer = RouteSerializer(route)
        return Response(serializer.data)


class RouteVehiclesView(APIView):
    """GET /api/routes/{id}/vehicles/"""

    def get(self, request, route_id: int):
        if route_id not in md.ROUTES_BY_ID:
            return Response({"detail": "Route not found."}, status=status.HTTP_404_NOT_FOUND)
        vehicles = [v for v in md.VEHICLES if v["route_id"] == route_id]
        serializer = VehicleSerializer(vehicles, many=True)
        return Response(serializer.data)


class VehicleDetailView(APIView):
    """GET /api/vehicles/{id}/"""

    def get(self, request, vehicle_id: int):
        vehicle = md.VEHICLES_BY_ID.get(vehicle_id)
        if vehicle is None:
            return Response({"detail": "Not found."}, status=status.HTTP_404_NOT_FOUND)
        serializer = VehicleSerializer(vehicle)
        return Response(serializer.data)


class TrafficListView(APIView):
    """GET /api/traffic/?bbox=minLat,minLng,maxLat,maxLng or ?route_id=<int>"""

    def get(self, request):
        items = list(md.TRAFFIC)

        # Optional bbox filter: minLat,minLng,maxLat,maxLng
        bbox = request.query_params.get("bbox")
        if bbox:
            try:
                min_lat, min_lng, max_lat, max_lng = map(float, bbox.split(","))
                items = [
                    t for t in items
                    if min_lat <= t["lat"] <= max_lat and min_lng <= t["lng"] <= max_lng
                ]
            except (ValueError, TypeError):
                pass  # ignore malformed bbox

        # Optional route_id filter (no-op in Phase 1, real spatial join in Phase 2)
        # route_id = request.query_params.get("route_id")

        serializer = TrafficSerializer(items, many=True)
        return Response(serializer.data)


class ReportListCreateView(APIView):
    """GET /api/reports/?user_id=<str>  |  POST /api/reports/"""

    def get(self, request):
        user_id = request.query_params.get("user_id", "")
        if user_id:
            reports = md.get_reports_by_user(user_id)
        else:
            reports = md.get_all_reports()
        serializer = ReportSerializer(reports, many=True)
        return Response(serializer.data)

    def post(self, request):
        in_serializer = CreateReportSerializer(data=request.data)
        if not in_serializer.is_valid():
            return Response(in_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        report = md.create_report(in_serializer.validated_data)
        out_serializer = ReportSerializer(report)
        return Response(out_serializer.data, status=status.HTTP_201_CREATED)

class EventListView(APIView):
    """GET /api/events/"""
    def get(self, request):
        category = request.query_params.get("category")
        events = md.EVENTS
        if category:
            events = [e for e in events if e["category"] == category]
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)

class LoginView(APIView):
    """POST /api/auth/login/"""
    def post(self, request):
        # Mock logic
        return Response({
            "token": "mock-jwt-token",
            "user": {
                "id": "1",
                "full_name": "Bikram Adhikari",
                "email": "bikram@gmail.com",
                "phone": request.data.get("phone", ""),
                "photo_url": "https://i.pravatar.cc/150?u=bikram",
                "member_since": "Jan 2024",
                "stats": {"trips": 34, "reports": 12, "posts": 420}
            }
        })

class SignUpView(APIView):
    """POST /api/auth/signup/"""
    def post(self, request):
        return Response({
            "token": "mock-jwt-token",
            "user": {
                "id": "2",
                "full_name": request.data.get("full_name", ""),
                "email": request.data.get("email", ""),
                "phone": request.data.get("phone", ""),
                "photo_url": None,
                "member_since": "Aug 2026",
                "stats": {"trips": 0, "reports": 0, "posts": 0}
            }
        }, status=status.HTTP_201_CREATED)
