"""
AI Kundli & Personalized Horoscopes Agent
Production-ready Flask API for astrological services
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
from datetime import datetime
import os
import traceback

from services.kundli_service import KundliService
from services.horoscope_service import HoroscopeService
from services.dosha_service import DoshaService
from services.cache_service import CacheService
from utils.validators import validate_birth_details, validate_horoscope_request
from utils.error_handler import handle_error

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize services
cache_service = CacheService()
kundli_service = KundliService(cache_service)
horoscope_service = HoroscopeService(cache_service)
dosha_service = DoshaService()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'AI Kundli & Horoscope Agent',
        'timestamp': datetime.utcnow().isoformat(),
        'version': '1.0.0'
    })

@app.route('/generate_kundli', methods=['POST'])
def generate_kundli():
    """
    Generate Kundli (Natal Chart) from birth details
    
    Expected JSON payload:
    {
        "name": "John Doe",
        "date_of_birth": "1990-05-15",
        "time_of_birth": "14:30",
        "place_of_birth": "New Delhi, India",
        "language": "english"
    }
    """
    try:
        data = request.get_json()
        
        # Validate input
        validation_error = validate_birth_details(data)
        if validation_error:
            return jsonify({'error': validation_error}), 400
        
        # Generate Kundli
        result = kundli_service.generate_kundli(
            name=data['name'],
            date_of_birth=data['date_of_birth'],
            time_of_birth=data['time_of_birth'],
            place_of_birth=data['place_of_birth'],
            language=data.get('language', 'english')
        )
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in generate_kundli: {str(e)}")
        logger.error(traceback.format_exc())
        return handle_error(e)

@app.route('/get_horoscope', methods=['POST'])
def get_horoscope():
    """
    Get horoscope predictions
    
    Expected JSON payload:
    {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "prediction_type": "daily",
        "language": "english"
    }
    """
    try:
        data = request.get_json()
        
        # Validate input
        validation_error = validate_horoscope_request(data)
        if validation_error:
            return jsonify({'error': validation_error}), 400
        
        # Generate horoscope
        result = horoscope_service.get_horoscope(
            birth_details=data['birth_details'],
            prediction_type=data.get('prediction_type', 'daily'),
            language=data.get('language', 'english')
        )
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in get_horoscope: {str(e)}")
        logger.error(traceback.format_exc())
        return handle_error(e)

@app.route('/detect_dosha', methods=['POST'])
def detect_dosha():
    """
    Detect doshas and provide remedies
    
    Expected JSON payload:
    {
        "birth_details": {
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "language": "english"
    }
    """
    try:
        data = request.get_json()
        
        # Validate input
        if not data or 'birth_details' not in data:
            return jsonify({'error': 'Birth details are required'}), 400
        
        validation_error = validate_birth_details(data['birth_details'])
        if validation_error:
            return jsonify({'error': validation_error}), 400
        
        # Detect doshas
        result = dosha_service.detect_doshas(
            birth_details=data['birth_details'],
            language=data.get('language', 'english')
        )
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in detect_dosha: {str(e)}")
        logger.error(traceback.format_exc())
        return handle_error(e)

@app.route('/compatibility', methods=['POST'])
def check_compatibility():
    """
    Check compatibility between two people
    
    Expected JSON payload:
    {
        "person1": {
            "name": "John",
            "date_of_birth": "1990-05-15",
            "time_of_birth": "14:30",
            "place_of_birth": "New Delhi, India"
        },
        "person2": {
            "name": "Jane",
            "date_of_birth": "1992-08-20",
            "time_of_birth": "10:15",
            "place_of_birth": "Mumbai, India"
        },
        "language": "english"
    }
    """
    try:
        data = request.get_json()
        
        if not data or 'person1' not in data or 'person2' not in data:
            return jsonify({'error': 'Both person1 and person2 details are required'}), 400
        
        # Validate both persons' details
        for person_key in ['person1', 'person2']:
            validation_error = validate_birth_details(data[person_key])
            if validation_error:
                return jsonify({'error': f'{person_key}: {validation_error}'}), 400
        
        # Check compatibility
        result = kundli_service.check_compatibility(
            person1=data['person1'],
            person2=data['person2'],
            language=data.get('language', 'english')
        )
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in check_compatibility: {str(e)}")
        logger.error(traceback.format_exc())
        return handle_error(e)

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'False').lower() == 'true'
    
    logger.info(f"Starting AI Kundli & Horoscope Agent on port {port}")
    app.run(host='0.0.0.0', port=port, debug=debug)