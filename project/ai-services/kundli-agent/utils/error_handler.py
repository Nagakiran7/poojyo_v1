"""
Error handling utilities
"""

from flask import jsonify
import logging

logger = logging.getLogger(__name__)

def handle_error(error):
    """Handle and format errors for API responses"""
    error_message = str(error)
    
    # Log the error
    logger.error(f"API Error: {error_message}")
    
    # Determine error type and status code
    if "not found" in error_message.lower():
        status_code = 404
        error_type = "NOT_FOUND"
    elif "invalid" in error_message.lower() or "validation" in error_message.lower():
        status_code = 400
        error_type = "VALIDATION_ERROR"
    elif "unauthorized" in error_message.lower():
        status_code = 401
        error_type = "UNAUTHORIZED"
    elif "forbidden" in error_message.lower():
        status_code = 403
        error_type = "FORBIDDEN"
    elif "timeout" in error_message.lower():
        status_code = 408
        error_type = "TIMEOUT"
    else:
        status_code = 500
        error_type = "INTERNAL_ERROR"
        error_message = "An internal error occurred. Please try again later."
    
    return jsonify({
        'error': {
            'type': error_type,
            'message': error_message,
            'status_code': status_code
        }
    }), status_code

class APIError(Exception):
    """Custom API Error class"""
    def __init__(self, message, status_code=500, error_type="API_ERROR"):
        self.message = message
        self.status_code = status_code
        self.error_type = error_type
        super().__init__(self.message)

class ValidationError(APIError):
    """Validation Error"""
    def __init__(self, message):
        super().__init__(message, 400, "VALIDATION_ERROR")

class NotFoundError(APIError):
    """Not Found Error"""
    def __init__(self, message):
        super().__init__(message, 404, "NOT_FOUND")

class ServiceUnavailableError(APIError):
    """Service Unavailable Error"""
    def __init__(self, message):
        super().__init__(message, 503, "SERVICE_UNAVAILABLE")