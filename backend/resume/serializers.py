from rest_framework import serializers
from .models import Project, Experience, Education, Skill

class BaseItemSerializer(serializers.ModelSerializer):
    class Meta:
        fields = '__all__'

class ProjectSerializer(BaseItemSerializer):
    class Meta(BaseItemSerializer.Meta):
        model = Project

class ExperienceSerializer(BaseItemSerializer):
    class Meta(BaseItemSerializer.Meta):
        model = Experience

class EducationSerializer(BaseItemSerializer):
    class Meta(BaseItemSerializer.Meta):
        model = Education

class SkillSerializer(BaseItemSerializer):
    class Meta(BaseItemSerializer.Meta):
        model = Skill