"""
Astrological Calculations Utility
"""

import math

class AstroCalculations:
    def __init__(self):
        # Zodiac signs
        self.signs = [
            'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
            'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
        ]
        
        # Rashis (same as signs but different naming convention)
        self.rashis = [
            'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
            'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'
        ]
        
        # Nakshatras
        self.nakshatras = [
            'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
            'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
            'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
            'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
            'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
        ]
        
        # Hindi translations
        self.signs_hindi = [
            'मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या',
            'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'
        ]
        
        self.nakshatras_hindi = [
            'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा',
            'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्व फाल्गुनी', 'उत्तर फाल्गुनी',
            'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
            'मूल', 'पूर्व आषाढ़ा', 'उत्तर आषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा',
            'पूर्व भाद्रपद', 'उत्तर भाद्रपद', 'रेवती'
        ]
    
    def get_sign_name(self, longitude, language='english'):
        """Get zodiac sign name from longitude"""
        sign_index = int(longitude // 30)
        if language == 'hindi':
            return self.signs_hindi[sign_index]
        return self.signs[sign_index]
    
    def get_rashi_name(self, rashi_index, language='english'):
        """Get rashi name from index"""
        if isinstance(rashi_index, float):
            rashi_index = int(rashi_index)
        
        if rashi_index < 0 or rashi_index >= len(self.rashis):
            rashi_index = 0
            
        if language == 'hindi':
            return self.signs_hindi[rashi_index]
        return self.rashis[rashi_index]
    
    def get_rashi(self, longitude):
        """Get rashi index from longitude"""
        return int(longitude // 30)
    
    def get_nakshatra(self, longitude):
        """Get nakshatra index from longitude"""
        # Each nakshatra spans 13°20' (13.333...)
        nakshatra_span = 360 / 27
        return int(longitude / nakshatra_span)
    
    def get_nakshatra_name(self, nakshatra_index, language='english'):
        """Get nakshatra name from index"""
        if isinstance(nakshatra_index, float):
            nakshatra_index = int(nakshatra_index)
            
        if nakshatra_index < 0 or nakshatra_index >= len(self.nakshatras):
            nakshatra_index = 0
            
        if language == 'hindi':
            return self.nakshatras_hindi[nakshatra_index]
        return self.nakshatras[nakshatra_index]
    
    def get_nakshatra_pada(self, longitude):
        """Get nakshatra pada (quarter) from longitude"""
        nakshatra_span = 360 / 27  # 13.333...
        position_in_nakshatra = longitude % nakshatra_span
        pada_span = nakshatra_span / 4  # Each pada is 1/4 of nakshatra
        return int(position_in_nakshatra / pada_span) + 1
    
    def degrees_to_dms(self, degrees):
        """Convert decimal degrees to degrees, minutes, seconds"""
        d = int(degrees)
        m = int((degrees - d) * 60)
        s = ((degrees - d) * 60 - m) * 60
        return {'degrees': d, 'minutes': m, 'seconds': round(s, 2)}
    
    def calculate_house_strength(self, planet_longitude, house_cusp):
        """Calculate planet strength in house (simplified)"""
        # Distance from house cusp
        distance = abs(planet_longitude - house_cusp)
        if distance > 180:
            distance = 360 - distance
        
        # Closer to cusp = stronger
        strength = max(0, 100 - (distance * 2))
        return round(strength, 2)
    
    def get_planetary_friendship(self, planet1, planet2):
        """Get friendship status between planets"""
        friendships = {
            'Sun': {'friends': ['Moon', 'Mars', 'Jupiter'], 'enemies': ['Venus', 'Saturn'], 'neutral': ['Mercury']},
            'Moon': {'friends': ['Sun', 'Mercury'], 'enemies': [], 'neutral': ['Mars', 'Jupiter', 'Venus', 'Saturn']},
            'Mars': {'friends': ['Sun', 'Moon', 'Jupiter'], 'enemies': ['Mercury'], 'neutral': ['Venus', 'Saturn']},
            'Mercury': {'friends': ['Sun', 'Venus'], 'enemies': ['Moon'], 'neutral': ['Mars', 'Jupiter', 'Saturn']},
            'Jupiter': {'friends': ['Sun', 'Moon', 'Mars'], 'enemies': ['Mercury', 'Venus'], 'neutral': ['Saturn']},
            'Venus': {'friends': ['Mercury', 'Saturn'], 'enemies': ['Sun', 'Moon'], 'neutral': ['Mars', 'Jupiter']},
            'Saturn': {'friends': ['Mercury', 'Venus'], 'enemies': ['Sun', 'Moon', 'Mars'], 'neutral': ['Jupiter']}
        }
        
        if planet1 in friendships:
            if planet2 in friendships[planet1]['friends']:
                return 'Friend'
            elif planet2 in friendships[planet1]['enemies']:
                return 'Enemy'
            else:
                return 'Neutral'
        
        return 'Unknown'
    
    def calculate_ashtakavarga_score(self, planet_positions):
        """Calculate simplified Ashtakavarga score"""
        # This is a very simplified version
        # Real Ashtakavarga calculation is much more complex
        total_score = 0
        
        for planet, position in planet_positions.items():
            if planet in ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']:
                # Simplified scoring based on sign position
                sign_index = int(position.get('longitude', 0) // 30)
                base_score = 4  # Base score for each planet
                
                # Adjust based on sign (simplified)
                if sign_index in [0, 4, 8]:  # Fire signs
                    base_score += 1
                elif sign_index in [1, 5, 9]:  # Earth signs
                    base_score += 0.5
                
                total_score += base_score
        
        return round(total_score, 1)
    
    def get_vimshottari_dasha_sequence(self):
        """Get Vimshottari Dasha sequence and periods"""
        return {
            'Ketu': 7,
            'Venus': 20,
            'Sun': 6,
            'Moon': 10,
            'Mars': 7,
            'Rahu': 18,
            'Jupiter': 16,
            'Saturn': 19,
            'Mercury': 17
        }
    
    def calculate_current_dasha(self, birth_moon_longitude):
        """Calculate current Mahadasha (simplified)"""
        # This is a simplified calculation
        # Real Vimshottari calculation requires birth time precision
        
        nakshatra = self.get_nakshatra(birth_moon_longitude)
        dasha_sequence = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury']
        
        # Starting dasha based on birth nakshatra
        start_index = nakshatra % 9
        current_dasha = dasha_sequence[start_index]
        
        return {
            'current_mahadasha': current_dasha,
            'sequence': dasha_sequence,
            'birth_nakshatra': self.get_nakshatra_name(nakshatra)
        }