from django.urls import path
from .views import (
    RouteListView,
    RouteDetailView,
    RouteVehiclesView,
    VehicleDetailView,
    TrafficListView,
    ReportListCreateView,
    EventListView,
    LoginView,
    SignUpView,
)

urlpatterns = [
    path("routes/", RouteListView.as_view(), name="route-list"),
    path("routes/<int:route_id>/", RouteDetailView.as_view(), name="route-detail"),
    path("routes/<int:route_id>/vehicles/", RouteVehiclesView.as_view(), name="route-vehicles"),
    path("vehicles/<int:vehicle_id>/", VehicleDetailView.as_view(), name="vehicle-detail"),
    path("traffic/", TrafficListView.as_view(), name="traffic-list"),
    path("reports/", ReportListCreateView.as_view(), name="report-list-create"),
    path("events/", EventListView.as_view(), name="event-list"),
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/signup/", SignUpView.as_view(), name="auth-signup"),
]
