from django.http import JsonResponse
from .serializers import CarSerializer, CarTypeSerializer, RentalPlaceSerializer, ReturnPlaceSerializer, BookingSerializer, BlogSerializer, ReviewSerializer,DetailSerializer
from .models import Car, CarType, RentalPlace, ReturnPlace,Blog, Review, Detail
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import generics
from django.core.mail import send_mail   # ✅ IMPORTANT



# Create your views here.
@api_view(['GET'])
def cars_list(request):
    cars = Car.objects.all()
    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def car_booking(request):
    if request.method == 'POST':
        serializer = BookingSerializer(data=request.data)

        if serializer.is_valid():
            booking = serializer.save()

            # Email Content  <-- FIXED (inside the if block)
            subject = "New Booking Received"
            message = f"""
New Booking Details:

Name: {booking.name}
Email: {booking.email}
Phone: {booking.mob_number}
Car: {booking.car_name}
Rental Place: {booking.rental_place}
Return Place: {booking.return_place}
Rental Date: {booking.rental_date}
Return Date: {booking.return_date}
Time: {booking.date_time}
            """

            # Send the email
            send_mail(
                subject,
                message,
                "sachingangrade13@gmail.com",    # FROM
                ["sachingangrade10@gmail.com"], # TO
                fail_silently=False,
            )

            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)
@api_view(['GET'])
def car_types_list(request):
    car_types = CarType.objects.all()
    serializer = CarTypeSerializer(car_types, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def rental_places_list(request):
    rental_places = RentalPlace.objects.all()
    serializer = RentalPlaceSerializer(rental_places, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def return_places_list(request):    
    return_places = ReturnPlace.objects.all()
    serializer = ReturnPlaceSerializer(return_places, many=True)
    return Response(serializer.data)


# List all blogs or create a new one
class BlogListCreateView(generics.ListCreateAPIView):
    queryset = Blog.objects.all().order_by("-created_at")
    serializer_class = BlogSerializer

# Get a single blog by ID
class BlogDetailView(generics.RetrieveAPIView):
    queryset = Blog.objects.all()
    serializer_class = BlogSerializer

class ReviewListCreateView(generics.ListCreateAPIView):
    queryset = Review.objects.all().order_by('-created_at')
    serializer_class = ReviewSerializer

class ReviewDeleteView(generics.DestroyAPIView):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

# class DetailView(generics.RetrieveAPIView):
#     queryset = Detail.objects.all()
#     serializer_class = DetailSerializer

@api_view(['GET'])
def get_detail(request):

    detail = Detail.objects.first()
    serializer = DetailSerializer(detail)
    return Response(serializer.data)
