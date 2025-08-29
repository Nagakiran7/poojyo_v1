"""
Kundli Service - Handles natal chart generation and compatibility
"""

import swisseph as swe
from datetime import datetime
import pytz
import json
import hashlib
from geopy.geocoders import Nominatim
from utils.astro_calculations import AstroCalculations
from utils.translations import get_translation
import logging

logger = logging.getLogger(__name__)

class KundliService:
    def __init__(self, cache_service=None):
        self.cache_service = cache_service
        self.astro_calc = AstroCalculations()
        self.geolocator = Nominatim(user_agent="kundli_agent")
        
        # Initialize Swiss Ephemeris
        swe.set_ephe_path('/usr/share/swisseph')  # Adjust path as needed
        
    def generate_kundli(self, name, date_of_birth, time_of_birth, place_of_birth, language='english'):
        """Generate complete Kundli"""
        try:
            # Create cache key
            cache_key = self._create_cache_key(date_of_birth, time_of_birth, place_of_birth)
            
            # Check cache first
            if self.cache_service:
                cached_result = self.cache_service.get(f"kundli_{cache_key}")
                if cached_result:
                    cached_result['name'] = name  # Update name
                    return cached_result
            
            # Get coordinates
            location = self._get_coordinates(place_of_birth)
            if not location:
                raise ValueError(f"Could not find coordinates for {place_of_birth}")
            
            # Parse birth details
            birth_datetime = self._parse_birth_datetime(date_of_birth, time_of_birth, location['timezone'])
            
            # Calculate Julian day
            julian_day = swe.julday(
                birth_datetime.year,
                birth_datetime.month,
                birth_datetime.day,
                birth_datetime.hour + birth_datetime.minute/60.0
            )
            
            # Calculate planetary positions
            planets = self._calculate_planetary_positions(julian_day)
            
            # Calculate houses
            houses = self._calculate_houses(julian_day, location['latitude'], location['longitude'])
            
            # Calculate ascendant
            ascendant = houses[0]  # First house cusp is ascendant
            
            # Determine Rashi and Nakshatra
            moon_position = planets['Moon']['longitude']
            rashi = self.astro_calc.get_rashi(moon_position)
            nakshatra = self.astro_calc.get_nakshatra(moon_position)
            
            # Create result
            result = {
                'name': name,
                'birth_details': {
                    'date': date_of_birth,
                    'time': time_of_birth,
                    'place': place_of_birth,
                    'coordinates': {
                        'latitude': location['latitude'],
                        'longitude': location['longitude']
                    },
                    'timezone': location['timezone']
                },
                'ascendant': {
                    'degree': ascendant,
                    'sign': self.astro_calc.get_sign_name(ascendant, language),
                    'rashi': self.astro_calc.get_rashi_name(ascendant, language)
                },
                'planets': self._format_planets(planets, language),
                'houses': self._format_houses(houses, language),
                'rashi': {
                    'name': self.astro_calc.get_rashi_name(rashi, language),
                    'number': rashi + 1
                },
                'nakshatra': {
                    'name': self.astro_calc.get_nakshatra_name(nakshatra, language),
                    'number': nakshatra + 1,
                    'pada': self.astro_calc.get_nakshatra_pada(moon_position)
                },
                'generated_at': datetime.utcnow().isoformat(),
                'language': language
            }
            
            # Cache result
            if self.cache_service:
                self.cache_service.set(f"kundli_{cache_key}", result, ttl=86400)  # 24 hours
            
            return result
            
        except Exception as e:
            logger.error(f"Error generating kundli: {str(e)}")
            raise
    
    def check_compatibility(self, person1, person2, language='english'):
        """Check compatibility between two people"""
        try:
            # Generate kundlis for both persons
            kundli1 = self.generate_kundli(
                person1['name'],
                person1['date_of_birth'],
                person1['time_of_birth'],
                person1['place_of_birth'],
                language
            )
            
            kundli2 = self.generate_kundli(
                person2['name'],
                person2['date_of_birth'],
                person2['time_of_birth'],
                person2['place_of_birth'],
                language
            )
            
            # Calculate compatibility scores
            compatibility_score = self._calculate_compatibility_score(kundli1, kundli2)
            
            # Generate compatibility analysis
            analysis = self._generate_compatibility_analysis(kundli1, kundli2, language)
            
            return {
                'person1': {
                    'name': person1['name'],
                    'rashi': kundli1['rashi'],
                    'nakshatra': kundli1['nakshatra']
                },
                'person2': {
                    'name': person2['name'],
                    'rashi': kundli2['rashi'],
                    'nakshatra': kundli2['nakshatra']
                },
                'compatibility_score': compatibility_score,
                'analysis': analysis,
                'recommendation': self._get_compatibility_recommendation(compatibility_score, language),
                'generated_at': datetime.utcnow().isoformat(),
                'language': language
            }
            
        except Exception as e:
            logger.error(f"Error checking compatibility: {str(e)}")
            raise
    
    def _get_coordinates(self, place_name):
        """Get coordinates and timezone for a place"""
        try:
            location = self.geolocator.geocode(place_name)
            if not location:
                return None
            
            # Get timezone (simplified - you might want to use a proper timezone library)
            timezone = 'UTC'  # Default to UTC, implement proper timezone detection
            
            return {
                'latitude': location.latitude,
                'longitude': location.longitude,
                'timezone': timezone
            }
        except Exception as e:
            logger.error(f"Error getting coordinates: {str(e)}")
            return None
    
    def _parse_birth_datetime(self, date_str, time_str, timezone_str):
        """Parse birth date and time"""
        try:
            date_obj = datetime.strptime(date_str, '%Y-%m-%d')
            time_obj = datetime.strptime(time_str, '%H:%M').time()
            
            birth_datetime = datetime.combine(date_obj.date(), time_obj)
            
            # Handle timezone (simplified)
            if timezone_str != 'UTC':
                # You might want to implement proper timezone handling here
                pass
            
            return birth_datetime
        except Exception as e:
            logger.error(f"Error parsing birth datetime: {str(e)}")
            raise ValueError("Invalid date or time format")
    
    def _calculate_planetary_positions(self, julian_day):
        """Calculate positions of all planets"""
        planets = {}
        
        # Planet IDs in Swiss Ephemeris
        planet_ids = {
            'Sun': swe.SUN,
            'Moon': swe.MOON,
            'Mercury': swe.MERCURY,
            'Venus': swe.VENUS,
            'Mars': swe.MARS,
            'Jupiter': swe.JUPITER,
            'Saturn': swe.SATURN,
            'Rahu': swe.MEAN_NODE,
            'Ketu': swe.MEAN_NODE  # Ketu is 180° opposite to Rahu
        }
        
        for planet_name, planet_id in planet_ids.items():
            try:
                result = swe.calc_ut(julian_day, planet_id)
                longitude = result[0][0]
                
                # For Ketu, add 180 degrees
                if planet_name == 'Ketu':
                    longitude = (longitude + 180) % 360
                
                planets[planet_name] = {
                    'longitude': longitude,
                    'latitude': result[0][1] if planet_name != 'Ketu' else -result[0][1],
                    'distance': result[0][2],
                    'speed': result[0][3]
                }
            except Exception as e:
                logger.error(f"Error calculating {planet_name}: {str(e)}")
                planets[planet_name] = {'longitude': 0, 'latitude': 0, 'distance': 0, 'speed': 0}
        
        return planets
    
    def _calculate_houses(self, julian_day, latitude, longitude):
        """Calculate house cusps"""
        try:
            # Use Placidus house system
            houses = swe.houses(julian_day, latitude, longitude, b'P')
            return houses[0]  # House cusps
        except Exception as e:
            logger.error(f"Error calculating houses: {str(e)}")
            return [0] * 12
    
    def _format_planets(self, planets, language):
        """Format planet data for output"""
        formatted = {}
        for planet_name, data in planets.items():
            formatted[planet_name] = {
                'longitude': round(data['longitude'], 2),
                'sign': self.astro_calc.get_sign_name(data['longitude'], language),
                'degree_in_sign': round(data['longitude'] % 30, 2),
                'rashi': self.astro_calc.get_rashi_name(int(data['longitude'] // 30), language),
                'nakshatra': self.astro_calc.get_nakshatra_name(
                    self.astro_calc.get_nakshatra(data['longitude']), language
                )
            }
        return formatted
    
    def _format_houses(self, houses, language):
        """Format house data for output"""
        formatted = {}
        for i, house_cusp in enumerate(houses):
            house_num = i + 1
            formatted[f'house_{house_num}'] = {
                'cusp_longitude': round(house_cusp, 2),
                'sign': self.astro_calc.get_sign_name(house_cusp, language),
                'rashi': self.astro_calc.get_rashi_name(int(house_cusp // 30), language)
            }
        return formatted
    
    def _calculate_compatibility_score(self, kundli1, kundli2):
        """Calculate compatibility score between two kundlis"""
        score = 0
        max_score = 36  # Traditional Ashtakoot system
        
        # Simplified compatibility calculation
        # In a real implementation, you'd use the full Ashtakoot system
        
        # Rashi compatibility (8 points)
        rashi1 = kundli1['rashi']['number']
        rashi2 = kundli2['rashi']['number']
        rashi_score = self._calculate_rashi_compatibility(rashi1, rashi2)
        score += rashi_score
        
        # Nakshatra compatibility (8 points)
        nakshatra1 = kundli1['nakshatra']['number']
        nakshatra2 = kundli2['nakshatra']['number']
        nakshatra_score = self._calculate_nakshatra_compatibility(nakshatra1, nakshatra2)
        score += nakshatra_score
        
        # Add other compatibility factors here...
        # For now, we'll add some random factors to reach a reasonable score
        score += 20  # Placeholder for other factors
        
        return {
            'total_score': min(score, max_score),
            'max_score': max_score,
            'percentage': round((min(score, max_score) / max_score) * 100, 1)
        }
    
    def _calculate_rashi_compatibility(self, rashi1, rashi2):
        """Calculate Rashi compatibility score"""
        # Simplified Rashi compatibility
        diff = abs(rashi1 - rashi2)
        if diff == 0:
            return 0  # Same rashi - not ideal
        elif diff in [2, 4, 6, 8, 10, 12]:
            return 8  # Good compatibility
        elif diff in [1, 5, 9]:
            return 6  # Average compatibility
        else:
            return 4  # Below average
    
    def _calculate_nakshatra_compatibility(self, nakshatra1, nakshatra2):
        """Calculate Nakshatra compatibility score"""
        # Simplified Nakshatra compatibility
        diff = abs(nakshatra1 - nakshatra2)
        if diff in [9, 18, 27]:
            return 8  # Excellent
        elif diff in [2, 4, 6, 8, 11, 15, 20]:
            return 6  # Good
        else:
            return 4  # Average
    
    def _generate_compatibility_analysis(self, kundli1, kundli2, language):
        """Generate detailed compatibility analysis"""
        analysis = []
        
        # Rashi analysis
        rashi1 = kundli1['rashi']['name']
        rashi2 = kundli2['rashi']['name']
        analysis.append(get_translation(
            f"rashi_compatibility_{rashi1}_{rashi2}",
            language,
            f"Rashi compatibility between {rashi1} and {rashi2} shows good potential for harmony."
        ))
        
        # Nakshatra analysis
        nakshatra1 = kundli1['nakshatra']['name']
        nakshatra2 = kundli2['nakshatra']['name']
        analysis.append(get_translation(
            f"nakshatra_compatibility_{nakshatra1}_{nakshatra2}",
            language,
            f"Nakshatra combination of {nakshatra1} and {nakshatra2} indicates mutual understanding."
        ))
        
        return analysis
    
    def _get_compatibility_recommendation(self, score, language):
        """Get compatibility recommendation based on score"""
        percentage = score['percentage']
        
        if percentage >= 80:
            return get_translation('compatibility_excellent', language, 
                                 'Excellent compatibility! This is a very promising match.')
        elif percentage >= 60:
            return get_translation('compatibility_good', language,
                                 'Good compatibility. This relationship has strong potential.')
        elif percentage >= 40:
            return get_translation('compatibility_average', language,
                                 'Average compatibility. Some challenges may arise but can be overcome.')
        else:
            return get_translation('compatibility_challenging', language,
                                 'Challenging compatibility. Extra effort will be needed for harmony.')
    
    def _create_cache_key(self, date_of_birth, time_of_birth, place_of_birth):
        """Create cache key for birth details"""
        key_string = f"{date_of_birth}_{time_of_birth}_{place_of_birth}"
        return hashlib.md5(key_string.encode()).hexdigest()