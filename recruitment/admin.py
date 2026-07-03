from django.contrib import admin
from .models import User, Job, Application, Interview, Feedback, Enquiry

admin.site.register(User)
admin.site.register(Job)
admin.site.register(Application)
admin.site.register(Interview)
admin.site.register(Feedback)
admin.site.register(Enquiry)