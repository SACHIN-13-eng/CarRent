from django.contrib import admin
from .models import Car, Booking, CarType, RentalPlace, ReturnPlace, Blog , Review, Detail

# Register your models here.

    
admin.site.register(CarType)
admin.site.register(RentalPlace)    
admin.site.register(ReturnPlace)

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ("title", "author_name", "created_at")
    search_fields = ("title", "author_name")

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('name', 'company', 'rating', 'created_at')
    search_fields = ('name', 'company', 'comment')

@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ('car_id', 'car_name', 'car_model', 'car_rent', 'car_type')
    search_fields = ('car_name', 'car_model', 'car_type__car_name')
    list_filter = ('car_type', 'car_aircondition', 'car_gearbox')


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'id', 
        'name', 
        'email',
        'mob_number',
        'car_name', 
        'rental_place', 
        'return_place', 
        'rental_date', 
        'return_date', 
        'date_time'
    )
    search_fields = ('car_type__car_name','mob_number' 'rental_place__rp_name', 'return_place__ret_name')
    list_filter = ('rental_date', 'return_date', 'date_time')


@admin.register(Detail)
class DetailAdmin(admin.ModelAdmin):
    list_display = ('address', 'phone', 'email','mils_driven','happy_clients','years_experience','cars_available')
    search_fields = ('phone',)