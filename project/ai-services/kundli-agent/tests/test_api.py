"""
API Tests
"""

import pytest
import json
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_health_check(client):
    """Test health check endpoint"""
    response = client.get('/health')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['status'] == 'healthy'

def test_generate_kundli_valid_input(client):
    """Test kundli generation with valid input"""
    test_data = {
        "name": "Test User",
        "date_of_birth": "1990-05-15",
        "time_of_birth": "14:30",
        "place_of_birth": "New Delhi, India",
        "language": "english"
    }
    
    response = client.post('/generate_kundli', 
                          data=json.dumps(test_data),
                          content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'name' in data
    assert 'planets' in data
    assert 'houses' in data

def test_generate_kundli_invalid_input(client):
    """Test kundli generation with invalid input"""
    test_data = {
        "name": "Test User",
        "date_of_birth": "invalid-date",
        "time_of_birth": "14:30",
        "place_of_birth": "New Delhi, India"
    }
    
    response = client.post('/generate_kundli',
                          data=json.dumps(test_data),
                          content_type='application/json')
    
    assert response.status_code == 400

def test_get_horoscope_valid_input(client):
    """Test horoscope generation with valid input"""
    test_data = {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "prediction_type": "daily",
        "language": "english"
    }
    
    response = client.post('/get_horoscope',
                          data=json.dumps(test_data),
                          content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'predictions' in data
    assert 'prediction_type' in data

def test_detect_dosha_valid_input(client):
    """Test dosha detection with valid input"""
    test_data = {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "language": "english"
    }
    
    response = client.post('/detect_dosha',
                          data=json.dumps(test_data),
                          content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'doshas' in data
    assert 'total_doshas' in data

def test_compatibility_valid_input(client):
    """Test compatibility check with valid input"""
    test_data = {
        "person1": {
            "name": "Person 1",
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "person2": {
            "name": "Person 2",
            "date_of_birth": "1992-08-20",
            "time_of_birth": "10:15",
            "place_of_birth": "Mumbai, India"
        },
        "language": "english"
    }
    
    response = client.post('/compatibility',
                          data=json.dumps(test_data),
                          content_type='application/json')
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'compatibility_score' in data
    assert 'analysis' in data

if __name__ == '__main__':
    pytest.main([__file__])