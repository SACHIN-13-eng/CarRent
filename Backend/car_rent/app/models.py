from django.db import models

class CarType(models.Model):
    car_id = models.CharField(
        max_length=10,
        blank=True,      # Allows form validation to accept empty value (not very useful for primary_key though)
        null=True,       # Allows database to store NULL value (again, not needed for primary_key)
        default=None     # Default value is None (AutoField will still auto-increment)
    )

    car_name = models.CharField(
        max_length=100,
        blank=True,      # Allows this field to be left empty in forms or serializers
        null=True,       # Allows database to store NULL if car_name is not provided
        default=True     # Default value set to True (you can change this to a string like "Unknown")
    )

    def __str__(self):
        return str(self.car_name)
        
class RentalPlace(models.Model):
    rp_id=models.CharField(max_length=10, blank=True, null=True, default=None)
    rp_name=models.CharField(max_length=100, blank=True, null=True, default=True)
    
    def __str__(self):
            return str(self.rp_name)
        
        
class ReturnPlace(models.Model):
    ret_id=models.CharField(max_length=10, blank=True, null=True, default=None)
    ret_name=models.CharField(max_length=100, blank=True, null=True, default=True)
    
    def __str__(self):
            return str(self.ret_name)

class Car(models.Model):
    car_id=models.CharField(max_length=10, blank=True, null=True, default=None)
    car_name=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_model=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_type=models.ForeignKey(CarType, on_delete=models.CASCADE, blank=True, null=True)
    car_image1=models.ImageField(upload_to='car_images/', blank=True, null=True, default=None)
    car_image2=models.ImageField(upload_to='car_images/', blank=True, null=True,default=None)
    car_image3=models.ImageField(upload_to='car_images/', blank=True, null=True,default=None)
    car_gearbox=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_seat=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_rent=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_aircondition=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_fuel=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_door=models.CharField(max_length=100, blank=True, null=True, default=True)
    car_average=models.CharField(max_length=100, blank=True, null=True, default=True)

    def __str__(self):
        return str(self.car_name)


class Booking(models.Model):
     name=models.CharField(max_length=100, blank=True, null=True)
     email=models.CharField(max_length=100, blank=True, null=True)
     mob_number=models.CharField(max_length=100, blank=True, null=True)
     car_name=models.ForeignKey(Car, on_delete=models.CASCADE, blank=True, null=True)
     rental_place=models.ForeignKey(RentalPlace, on_delete=models.CASCADE, blank=True, null=True)
     return_place=models.ForeignKey(ReturnPlace, on_delete=models.CASCADE, blank=True, null=True)
     rental_date=models.DateField(max_length=100, blank=True, null=True)
     return_date=models.DateField(max_length=100, blank=True, null=True)
     date_time=models.DateTimeField(auto_now_add=True)

     def __str__(self):
         return str(self.car_name)

class Blog(models.Model):
    title = models.CharField(max_length=200)
    short_description = models.TextField(max_length=300)
    content = models.TextField()
    author_name = models.CharField(max_length=100)
    image = models.ImageField(upload_to="blogs/", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    


class Review(models.Model):
    name = models.CharField(max_length=100)
    company = models.CharField(max_length=150, blank=True, null=True)
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    profile_image = models.ImageField(upload_to='review_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.rating}⭐"


class Detail(models.Model):
    address = models.CharField(max_length=255)
    phone = models.CharField(max_length=50)
    email = models.EmailField()
    cars_available = models.IntegerField()
    happy_clients = models.IntegerField()
    years_experience = models.IntegerField()    
    mils_driven = models.IntegerField()


    def __str__(self):
        return self.email   
    
