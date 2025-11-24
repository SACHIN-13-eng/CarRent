from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static
from .views import BlogListCreateView, BlogDetailView, ReviewListCreateView, ReviewDeleteView


urlpatterns = [
    
     path('cars_list/', views.cars_list, name='car-list'),
     path('car_booking/', views.car_booking, name='car-booking'),
     path('car_types_list/', views.car_types_list, name='car-type-list'),
     path('rental_place_list/', views.rental_places_list, name='rental-place-list'),
     path('return_place_list/', views.return_places_list, name='return-place-list'),
     
     path("blogs/", BlogListCreateView.as_view(), name="blog-list"),
     path("blogs/<int:pk>/", BlogDetailView.as_view(), name="blog-detail"),

     path('reviews/', ReviewListCreateView.as_view(), name='review-list-create'),
     path('reviews/<int:pk>/', ReviewDeleteView.as_view(), name='review-delete'),

     # path('Details/', views.Detail, name='Details'),
    path("Details/", views.get_detail, name="Details"),

     
]

# if settings.DEBUG:
#     urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)