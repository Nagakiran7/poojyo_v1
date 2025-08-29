"""
Input validation utilities
"""

from datetime import datetime
import re

def validate_birth_details(data):
    """Validate birth details input"""
    if not data:
        return "Birth details are required"
    
    # Check required fields
    required_fields = ['date_of_birth', 'time_of_birth', 'place_of_birth']
    for field in required_fields:
        if field not in data or not data[field]:
            return f"{field.replace('_', ' ').title()} is required"
    
    # Validate date format
    try:
        datetime.strptime(data['date_of_birth'], '%Y-%m-%d')
    except ValueError:
        return "Invalid date format. Use YYYY-MM-DD"
    
    # Validate time format
    try:
        datetime.strptime(data['time_of_birth'], '%H:%M')
    except ValueError:
        return "Invalid time format. Use HH:MM (24-hour format)"
    
    # Validate place (basic check)
    if len(data['place_of_birth'].strip()) < 2:
        return "Place of birth must be at least 2 characters long"
    
    # Validate name if present
    if 'name' in data and data['name']:
        if len(data['name'].strip()) < 1:
            return "Name cannot be empty"
        if not re.match(r'^[a-zA-Z\s.]+$', data['name']):
            return "Name can only contain letters, spaces, and dots"
    
    return None

def validate_horoscope_request(data):
    """Validate horoscope request input"""
    if not data:
        return "Request data is required"
    
    if 'birth_details' not in data:
        return "Birth details are required"
    
    # Validate birth details
    birth_validation = validate_birth_details(data['birth_details'])
    if birth_validation:
        return f"Birth details: {birth_validation}"
    
    # Validate prediction type
    valid_types = ['daily', 'weekly', 'monthly', 'yearly']
    prediction_type = data.get('prediction_type', 'daily')
    if prediction_type not in valid_types:
        return f"Invalid prediction type. Must be one of: {', '.join(valid_types)}"
    
    # Validate language
    valid_languages = ['english', 'hindi']
    language = data.get('language', 'english')
    if language not in valid_languages:
        return f"Invalid language. Must be one of: {', '.join(valid_languages)}"
    
    return None

def validate_compatibility_request(data):
    """Validate compatibility request input"""
    if not data:
        return "Request data is required"
    
    if 'person1' not in data or 'person2' not in data:
        return "Both person1 and person2 details are required"
    
    # Validate both persons' details
    for person_key in ['person1', 'person2']:
        validation_error = validate_birth_details(data[person_key])
        if validation_error:
            return f"{person_key}: {validation_error}"
    
    return None

def sanitize_input(text):
    """Sanitize text input"""
    if not isinstance(text, str):
        return str(text)
    
    # Remove potentially harmful characters
    sanitized = re.sub(r'[<>"\']', '', text)
    
    # Limit length
    return sanitized[:500]

def validate_coordinates(latitude, longitude):
    """Validate geographical coordinates"""
    try:
        lat = float(latitude)
        lon = float(longitude)
        
        if not (-90 <= lat <= 90):
            return "Latitude must be between -90 and 90 degrees"
        
        if not (-180 <= lon <= 180):
            return "Longitude must be between -180 and 180 degrees"
        
        return None
        
    except (ValueError, TypeError):
        return "Invalid coordinate format"

def validate_date_range(date_str, min_year=1900, max_year=None):
    """Validate date is within reasonable range"""
    try:
        date_obj = datetime.strptime(date_str, '%Y-%m-%d')
        
        if max_year is None:
            max_year = datetime.now().year
        
        if not (min_year <= date_obj.year <= max_year):
            return f"Year must be between {min_year} and {max_year}"
        
        return None
        
    except ValueError:
        return "Invalid date format"