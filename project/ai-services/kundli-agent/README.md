# AI Kundli & Personalized Horoscopes Agent

A comprehensive Python-based AI Agent for generating Kundli (Natal Charts), personalized horoscopes, dosha detection, and compatibility analysis using Vedic astrology principles.

## 🌟 Features

### 1. **Instant Kundli Generation**
- Accepts birth details (Name, Date, Time, Place)
- Converts location to coordinates using geocoding
- Calculates planetary positions using Swiss Ephemeris
- Determines Ascendant, Houses, Nakshatra & Rashi
- Supports English and Hindi languages

### 2. **Horoscope Predictions**
- Daily, Weekly, Monthly, and Yearly predictions
- Based on current planetary transits
- Personalized based on birth chart
- Includes lucky numbers, colors, and favorable times
- Structured JSON output for easy frontend integration

### 3. **Dosha Detection & Remedies**
- **Mangal Dosh** (Mars Dosha)
- **Kaal Sarp Dosh**
- **Pitru Dosh** (Ancestral Karma)
- **Shani Dosh** (Saturn Dosha)
- **Rahu Dosh**
- Personalized remedies and suggestions
- Severity assessment

### 4. **Compatibility Analysis**
- Marriage compatibility using Ashtakoot system
- Rashi and Nakshatra matching
- Detailed compatibility score and analysis
- Recommendations based on compatibility

### 5. **Additional Features**
- Multi-language support (English/Hindi)
- Caching for improved performance
- Comprehensive error handling
- Production-ready architecture
- RESTful API design

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip package manager

### Installation

1. **Clone or create the project directory:**
```bash
mkdir ai-kundli-agent
cd ai-kundli-agent
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Install Swiss Ephemeris data files:**
```bash
# On Ubuntu/Debian
sudo apt-get install libswe-dev

# On macOS
brew install swisseph

# Or download manually from https://www.astro.com/swisseph/
```

4. **Run the application:**
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "AI Kundli & Horoscope Agent",
  "timestamp": "2024-01-15T10:30:00Z",
  "version": "1.0.0"
}
```

#### 2. Generate Kundli
```http
POST /generate_kundli
```

**Request Body:**
```json
{
  "name": "Rahul Sharma",
  "date_of_birth": "1990-05-15",
  "time_of_birth": "14:30",
  "place_of_birth": "New Delhi, India",
  "language": "english"
}
```

**Response:**
```json
{
  "name": "Rahul Sharma",
  "birth_details": {
    "date": "1990-05-15",
    "time": "14:30",
    "place": "New Delhi, India",
    "coordinates": {
      "latitude": 28.6139,
      "longitude": 77.2090
    }
  },
  "ascendant": {
    "degree": 125.45,
    "sign": "Leo",
    "rashi": "Simha"
  },
  "planets": {
    "Sun": {
      "longitude": 54.23,
      "sign": "Gemini",
      "degree_in_sign": 24.23,
      "rashi": "Mithuna",
      "nakshatra": "Punarvasu"
    }
  },
  "houses": {
    "house_1": {
      "cusp_longitude": 125.45,
      "sign": "Leo",
      "rashi": "Simha"
    }
  },
  "rashi": {
    "name": "Taurus",
    "number": 2
  },
  "nakshatra": {
    "name": "Rohini",
    "number": 4,
    "pada": 2
  }
}
```

#### 3. Get Horoscope
```http
POST /get_horoscope
```

**Request Body:**
```json
{
  "birth_details": {
    "date_of_birth": "1990-05-15",
    "time_of_birth": "14:30",
    "place_of_birth": "New Delhi, India"
  },
  "prediction_type": "daily",
  "language": "english"
}
```

**Response:**
```json
{
  "prediction_type": "daily",
  "birth_rashi": {
    "name": "Taurus",
    "number": 2,
    "lord": "Venus"
  },
  "predictions": {
    "general": "Today brings emotional clarity and inner peace...",
    "love": "Romance is in the air. Express your feelings openly.",
    "career": "Leadership opportunities present themselves today.",
    "health": "High energy levels support physical activities.",
    "finance": "Investment opportunities look promising today.",
    "lucky_number": 7,
    "lucky_color": "Green",
    "favorable_time": "10:00 AM - 12:00 PM"
  }
}
```

#### 4. Detect Doshas
```http
POST /detect_dosha
```

**Request Body:**
```json
{
  "birth_details": {
    "date_of_birth": "1990-05-15",
    "time_of_birth": "14:30",
    "place_of_birth": "New Delhi, India"
  },
  "language": "english"
}
```

**Response:**
```json
{
  "doshas": {
    "mangal_dosh": {
      "present": true,
      "severity": "Medium",
      "mars_house": 7,
      "description": "Mars positioned in certain houses causing marital issues",
      "effects": [
        "Delays or obstacles in marriage",
        "Conflicts in marital relationships"
      ],
      "remedies": [
        "Recite Hanuman Chalisa daily",
        "Fast on Tuesdays",
        "Donate red lentils and jaggery"
      ]
    }
  },
  "active_doshas": ["mangal_dosh"],
  "total_doshas": 1,
  "overall_assessment": "One dosha detected. With proper remedies, its effects can be minimized."
}
```

#### 5. Compatibility Check
```http
POST /compatibility
```

**Request Body:**
```json
{
  "person1": {
    "name": "Rahul",
    "date_of_birth": "1990-05-15",
    "time_of_birth": "14:30",
    "place_of_birth": "New Delhi, India"
  },
  "person2": {
    "name": "Priya",
    "date_of_birth": "1992-08-20",
    "time_of_birth": "10:15",
    "place_of_birth": "Mumbai, India"
  },
  "language": "english"
}
```

**Response:**
```json
{
  "person1": {
    "name": "Rahul",
    "rashi": {"name": "Taurus", "number": 2},
    "nakshatra": {"name": "Rohini", "number": 4}
  },
  "person2": {
    "name": "Priya",
    "rashi": {"name": "Leo", "number": 5},
    "nakshatra": {"name": "Magha", "number": 10}
  },
  "compatibility_score": {
    "total_score": 28,
    "max_score": 36,
    "percentage": 77.8
  },
  "analysis": [
    "Rashi compatibility between Taurus and Leo shows good potential for harmony.",
    "Nakshatra combination indicates mutual understanding."
  ],
  "recommendation": "Good compatibility. This relationship has strong potential."
}
```

## 🧪 Testing

### Run Unit Tests
```bash
python -m pytest tests/ -v
```

### Run API Examples
```bash
python examples/api_examples.py
```

## 🏗️ Architecture

### Project Structure
```
ai-services/kundli-agent/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── services/
│   ├── kundli_service.py     # Kundli generation logic
│   ├── horoscope_service.py  # Horoscope predictions
│   ├── dosha_service.py      # Dosha detection
│   └── cache_service.py      # Caching functionality
├── utils/
│   ├── astro_calculations.py # Astrological calculations
│   ├── translations.py       # Multi-language support
│   ├── validators.py         # Input validation
│   └── error_handler.py      # Error handling
├── tests/
│   └── test_api.py          # API tests
├── examples/
│   └── api_examples.py      # Usage examples
└── README.md
```

### Key Components

1. **Services Layer**: Core business logic for different astrological calculations
2. **Utils Layer**: Helper functions for calculations, translations, and validation
3. **API Layer**: RESTful endpoints with proper error handling
4. **Caching**: Redis/Memory caching for improved performance
5. **Testing**: Comprehensive test suite

## 🌐 Deployment

### Using Gunicorn (Production)
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Using Docker
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### Environment Variables
```bash
export PORT=5000
export DEBUG=False
export REDIS_URL=redis://localhost:6379
```

## 🔧 Configuration

### Swiss Ephemeris Setup
The application uses Swiss Ephemeris for accurate planetary calculations. Ensure the ephemeris data files are available:

1. Download from: https://www.astro.com/swisseph/
2. Place in `/usr/share/swisseph/` or update the path in `kundli_service.py`

### Redis Setup (Optional)
For production caching:
```bash
# Install Redis
sudo apt-get install redis-server

# Start Redis
redis-server

# Configure in cache_service.py
use_redis=True
```

## 📊 Performance

- **Caching**: Results cached for 24 hours to improve response times
- **Lazy Loading**: Calculations performed only when needed
- **Optimized Algorithms**: Efficient astrological calculations
- **Error Handling**: Graceful degradation on service failures

## 🌍 Multi-Language Support

Currently supports:
- **English**: Complete translations
- **Hindi**: Core astrological terms and remedies

To add more languages, update `utils/translations.py`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the API documentation
2. Run the example scripts
3. Review the test cases
4. Check logs for detailed error messages

## 🔮 Future Enhancements

- [ ] Vedic chart visualization
- [ ] More dosha types
- [ ] Muhurat calculations
- [ ] Gemstone recommendations
- [ ] Transit predictions
- [ ] Dasha calculations
- [ ] More language support
- [ ] Mobile app integration
- [ ] Advanced compatibility algorithms

---

**Built with ❤️ for the spiritual community**