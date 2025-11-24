from rest_framework import serializers
from .models import CarType, RentalPlace, ReturnPlace, Car, Booking, Blog, Review, Detail

class CarTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = CarType
        #fields = ['id', 'car_name']
        fields = '__all__'


class RentalPlaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentalPlace
        fields = '__all__'

class ReturnPlaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ReturnPlace
        fields = '__all__'

class CarSerializer(serializers.ModelSerializer):
    car_type = CarTypeSerializer(read_only=True)
    class Meta:
        model = Car
        fields = '__all__'


class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = '__all__'


class BlogSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = "__all__"

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'
        
class DetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Detail
        fields = '__all__'