from django.db import models

class BaseItem(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    url = models.URLField(blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        abstract = True
        ordering = ['order']

    def __str__(self):
        return self.title

class Project(BaseItem):
    pass

class Experience(BaseItem):
    pass

class Education(BaseItem):
    pass

class Skill(BaseItem):
    pass