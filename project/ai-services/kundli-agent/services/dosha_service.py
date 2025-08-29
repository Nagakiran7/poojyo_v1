"""
Dosha Service - Detects doshas and provides remedies
"""

import swisseph as swe
from datetime import datetime
import logging
from utils.astro_calculations import AstroCalculations
from utils.translations import get_translation

logger = logging.getLogger(__name__)

class DoshaService:
    def __init__(self):
        self.astro_calc = AstroCalculations()
    
    def detect_doshas(self, birth_details, language='english'):
        """Detect all major doshas"""
        try:
            # Calculate planetary positions for birth time
            positions = self._calculate_birth_positions(birth_details)
            
            # Detect individual doshas
            mangal_dosh = self._detect_mangal_dosh(positions, language)
            kaal_sarp_dosh = self._detect_kaal_sarp_dosh(positions, language)
            pitru_dosh = self._detect_pitru_dosh(positions, language)
            shani_dosh = self._detect_shani_dosh(positions, language)
            rahu_dosh = self._detect_rahu_dosh(positions, language)
            
            # Compile results
            doshas = {
                'mangal_dosh': mangal_dosh,
                'kaal_sarp_dosh': kaal_sarp_dosh,
                'pitru_dosh': pitru_dosh,
                'shani_dosh': shani_dosh,
                'rahu_dosh': rahu_dosh
            }
            
            # Count active doshas
            active_doshas = [name for name, data in doshas.items() if data['present']]
            
            # Overall assessment
            overall_assessment = self._get_overall_assessment(active_doshas, language)
            
            return {
                'birth_details': birth_details,
                'doshas': doshas,
                'active_doshas': active_doshas,
                'total_doshas': len(active_doshas),
                'overall_assessment': overall_assessment,
                'general_remedies': self._get_general_remedies(active_doshas, language),
                'generated_at': datetime.utcnow().isoformat(),
                'language': language
            }
            
        except Exception as e:
            logger.error(f"Error detecting doshas: {str(e)}")
            raise
    
    def _calculate_birth_positions(self, birth_details):
        """Calculate planetary positions for birth time"""
        try:
            # Parse birth details
            date_str = birth_details['date_of_birth']
            time_str = birth_details['time_of_birth']
            
            date_obj = datetime.strptime(date_str, '%Y-%m-%d')
            time_obj = datetime.strptime(time_str, '%H:%M').time()
            birth_datetime = datetime.combine(date_obj.date(), time_obj)
            
            # Calculate Julian day
            julian_day = swe.julday(
                birth_datetime.year,
                birth_datetime.month,
                birth_datetime.day,
                birth_datetime.hour + birth_datetime.minute/60.0
            )
            
            # Get planetary positions
            positions = {}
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
                result = swe.calc_ut(julian_day, planet_id)
                longitude = result[0][0]
                
                # For Ketu, add 180 degrees
                if planet_name == 'Ketu':
                    longitude = (longitude + 180) % 360
                
                positions[planet_name] = {
                    'longitude': longitude,
                    'house': self._get_house_from_longitude(longitude),
                    'sign': int(longitude // 30) + 1
                }
            
            # Calculate houses (simplified - using equal house system)
            ascendant = positions['Sun']['longitude']  # Simplified
            positions['Ascendant'] = {'longitude': ascendant, 'house': 1, 'sign': int(ascendant // 30) + 1}
            
            return positions
            
        except Exception as e:
            logger.error(f"Error calculating birth positions: {str(e)}")
            return {}
    
    def _get_house_from_longitude(self, longitude):
        """Get house number from longitude (simplified)"""
        # This is a simplified calculation - in reality, you'd need the ascendant
        return ((int(longitude // 30)) % 12) + 1
    
    def _detect_mangal_dosh(self, positions, language):
        """Detect Mangal Dosh (Mars Dosha)"""
        try:
            mars_house = positions.get('Mars', {}).get('house', 0)
            
            # Mangal Dosh occurs when Mars is in 1st, 2nd, 4th, 7th, 8th, or 12th house
            dosha_houses = [1, 2, 4, 7, 8, 12]
            
            is_present = mars_house in dosha_houses
            severity = 'High' if mars_house in [1, 7, 8] else 'Medium' if is_present else 'None'
            
            effects = []
            remedies = []
            
            if is_present:
                effects = [
                    get_translation('mangal_dosh_effect_1', language, 
                                  'Delays or obstacles in marriage'),
                    get_translation('mangal_dosh_effect_2', language,
                                  'Conflicts in marital relationships'),
                    get_translation('mangal_dosh_effect_3', language,
                                  'Aggressive or impulsive behavior')
                ]
                
                remedies = [
                    get_translation('mangal_dosh_remedy_1', language,
                                  'Recite Hanuman Chalisa daily'),
                    get_translation('mangal_dosh_remedy_2', language,
                                  'Fast on Tuesdays'),
                    get_translation('mangal_dosh_remedy_3', language,
                                  'Donate red lentils and jaggery'),
                    get_translation('mangal_dosh_remedy_4', language,
                                  'Wear red coral gemstone after consultation'),
                    get_translation('mangal_dosh_remedy_5', language,
                                  'Visit Hanuman temple regularly')
                ]
            
            return {
                'present': is_present,
                'severity': severity,
                'mars_house': mars_house,
                'description': get_translation('mangal_dosh_desc', language,
                                             'Mars positioned in certain houses causing marital and temperament issues'),
                'effects': effects,
                'remedies': remedies
            }
            
        except Exception as e:
            logger.error(f"Error detecting Mangal Dosh: {str(e)}")
            return {'present': False, 'severity': 'None', 'effects': [], 'remedies': []}
    
    def _detect_kaal_sarp_dosh(self, positions, language):
        """Detect Kaal Sarp Dosh"""
        try:
            rahu_house = positions.get('Rahu', {}).get('house', 0)
            ketu_house = positions.get('Ketu', {}).get('house', 0)
            
            # Check if all planets are between Rahu and Ketu
            planet_houses = []
            for planet in ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']:
                house = positions.get(planet, {}).get('house', 0)
                if house:
                    planet_houses.append(house)
            
            # Simplified check - in reality, this is more complex
            is_present = len(set(planet_houses)) <= 6  # Simplified condition
            
            # Determine type based on Rahu position
            kaal_sarp_types = {
                1: 'Anant Kaal Sarp Dosh',
                2: 'Kulik Kaal Sarp Dosh', 
                3: 'Vasuki Kaal Sarp Dosh',
                4: 'Shankpal Kaal Sarp Dosh',
                5: 'Padma Kaal Sarp Dosh',
                6: 'Mahapadma Kaal Sarp Dosh',
                7: 'Takshak Kaal Sarp Dosh',
                8: 'Karkotak Kaal Sarp Dosh',
                9: 'Shankhnaad Kaal Sarp Dosh',
                10: 'Ghatak Kaal Sarp Dosh',
                11: 'Vishdhar Kaal Sarp Dosh',
                12: 'Sheshnag Kaal Sarp Dosh'
            }
            
            dosha_type = kaal_sarp_types.get(rahu_house, 'Unknown Type')
            severity = 'High' if is_present else 'None'
            
            effects = []
            remedies = []
            
            if is_present:
                effects = [
                    get_translation('kaal_sarp_effect_1', language,
                                  'Obstacles and delays in important life events'),
                    get_translation('kaal_sarp_effect_2', language,
                                  'Mental anxiety and restlessness'),
                    get_translation('kaal_sarp_effect_3', language,
                                  'Career and financial instability')
                ]
                
                remedies = [
                    get_translation('kaal_sarp_remedy_1', language,
                                  'Perform Kaal Sarp Dosh Puja at Trimbakeshwar'),
                    get_translation('kaal_sarp_remedy_2', language,
                                  'Recite Maha Mrityunjaya Mantra daily'),
                    get_translation('kaal_sarp_remedy_3', language,
                                  'Donate silver snake to temple'),
                    get_translation('kaal_sarp_remedy_4', language,
                                  'Feed milk to snakes on Nag Panchami'),
                    get_translation('kaal_sarp_remedy_5', language,
                                  'Wear Gomed (Hessonite) gemstone')
                ]
            
            return {
                'present': is_present,
                'severity': severity,
                'type': dosha_type,
                'rahu_house': rahu_house,
                'ketu_house': ketu_house,
                'description': get_translation('kaal_sarp_desc', language,
                                             'All planets positioned between Rahu and Ketu causing life obstacles'),
                'effects': effects,
                'remedies': remedies
            }
            
        except Exception as e:
            logger.error(f"Error detecting Kaal Sarp Dosh: {str(e)}")
            return {'present': False, 'severity': 'None', 'effects': [], 'remedies': []}
    
    def _detect_pitru_dosh(self, positions, language):
        """Detect Pitru Dosh"""
        try:
            sun_house = positions.get('Sun', {}).get('house', 0)
            rahu_house = positions.get('Rahu', {}).get('house', 0)
            
            # Pitru Dosh occurs when Sun is with Rahu or in certain combinations
            is_present = (abs(sun_house - rahu_house) <= 1) or (sun_house in [5, 9])
            
            severity = 'Medium' if is_present else 'None'
            
            effects = []
            remedies = []
            
            if is_present:
                effects = [
                    get_translation('pitru_dosh_effect_1', language,
                                  'Problems related to father or paternal lineage'),
                    get_translation('pitru_dosh_effect_2', language,
                                  'Obstacles in career and social status'),
                    get_translation('pitru_dosh_effect_3', language,
                                  'Health issues and lack of peace')
                ]
                
                remedies = [
                    get_translation('pitru_dosh_remedy_1', language,
                                  'Perform Pitru Paksha rituals annually'),
                    get_translation('pitru_dosh_remedy_2', language,
                                  'Feed Brahmins and poor people regularly'),
                    get_translation('pitru_dosh_remedy_3', language,
                                  'Donate food and clothes to needy'),
                    get_translation('pitru_dosh_remedy_4', language,
                                  'Plant and nurture trees'),
                    get_translation('pitru_dosh_remedy_5', language,
                                  'Recite Gayatri Mantra daily')
                ]
            
            return {
                'present': is_present,
                'severity': severity,
                'sun_house': sun_house,
                'description': get_translation('pitru_dosh_desc', language,
                                             'Ancestral karma affecting current life circumstances'),
                'effects': effects,
                'remedies': remedies
            }
            
        except Exception as e:
            logger.error(f"Error detecting Pitru Dosh: {str(e)}")
            return {'present': False, 'severity': 'None', 'effects': [], 'remedies': []}
    
    def _detect_shani_dosh(self, positions, language):
        """Detect Shani Dosh (Saturn Dosha)"""
        try:
            saturn_house = positions.get('Saturn', {}).get('house', 0)
            
            # Shani Dosh in certain houses
            dosha_houses = [1, 4, 7, 8, 10, 12]
            is_present = saturn_house in dosha_houses
            
            severity = 'High' if saturn_house in [1, 8, 12] else 'Medium' if is_present else 'None'
            
            effects = []
            remedies = []
            
            if is_present:
                effects = [
                    get_translation('shani_dosh_effect_1', language,
                                  'Delays and obstacles in life progress'),
                    get_translation('shani_dosh_effect_2', language,
                                  'Health issues, especially related to bones'),
                    get_translation('shani_dosh_effect_3', language,
                                  'Financial struggles and career setbacks')
                ]
                
                remedies = [
                    get_translation('shani_dosh_remedy_1', language,
                                  'Recite Shani Chalisa on Saturdays'),
                    get_translation('shani_dosh_remedy_2', language,
                                  'Donate black sesame seeds and oil'),
                    get_translation('shani_dosh_remedy_3', language,
                                  'Feed crows and help disabled people'),
                    get_translation('shani_dosh_remedy_4', language,
                                  'Wear blue sapphire after proper consultation'),
                    get_translation('shani_dosh_remedy_5', language,
                                  'Visit Shani temple on Saturdays')
                ]
            
            return {
                'present': is_present,
                'severity': severity,
                'saturn_house': saturn_house,
                'description': get_translation('shani_dosh_desc', language,
                                             'Saturn positioned unfavorably causing delays and hardships'),
                'effects': effects,
                'remedies': remedies
            }
            
        except Exception as e:
            logger.error(f"Error detecting Shani Dosh: {str(e)}")
            return {'present': False, 'severity': 'None', 'effects': [], 'remedies': []}
    
    def _detect_rahu_dosh(self, positions, language):
        """Detect Rahu Dosh"""
        try:
            rahu_house = positions.get('Rahu', {}).get('house', 0)
            
            # Rahu Dosh in certain houses
            dosha_houses = [1, 6, 7, 8, 12]
            is_present = rahu_house in dosha_houses
            
            severity = 'High' if rahu_house in [1, 8] else 'Medium' if is_present else 'None'
            
            effects = []
            remedies = []
            
            if is_present:
                effects = [
                    get_translation('rahu_dosh_effect_1', language,
                                  'Confusion and illusion in decision making'),
                    get_translation('rahu_dosh_effect_2', language,
                                  'Sudden ups and downs in life'),
                    get_translation('rahu_dosh_effect_3', language,
                                  'Problems with foreign connections')
                ]
                
                remedies = [
                    get_translation('rahu_dosh_remedy_1', language,
                                  'Recite Rahu Beej Mantra daily'),
                    get_translation('rahu_dosh_remedy_2', language,
                                  'Donate black and blue colored items'),
                    get_translation('rahu_dosh_remedy_3', language,
                                  'Feed stray dogs regularly'),
                    get_translation('rahu_dosh_remedy_4', language,
                                  'Wear Gomed (Hessonite) gemstone'),
                    get_translation('rahu_dosh_remedy_5', language,
                                  'Avoid alcohol and non-vegetarian food')
                ]
            
            return {
                'present': is_present,
                'severity': severity,
                'rahu_house': rahu_house,
                'description': get_translation('rahu_dosh_desc', language,
                                             'Rahu positioned unfavorably causing confusion and instability'),
                'effects': effects,
                'remedies': remedies
            }
            
        except Exception as e:
            logger.error(f"Error detecting Rahu Dosh: {str(e)}")
            return {'present': False, 'severity': 'None', 'effects': [], 'remedies': []}
    
    def _get_overall_assessment(self, active_doshas, language):
        """Get overall dosha assessment"""
        if not active_doshas:
            return get_translation('no_major_doshas', language,
                                 'No major doshas detected. Your birth chart shows favorable planetary positions.')
        
        severity_count = len(active_doshas)
        
        if severity_count == 1:
            return get_translation('mild_dosha_impact', language,
                                 'One dosha detected. With proper remedies, its effects can be minimized.')
        elif severity_count <= 3:
            return get_translation('moderate_dosha_impact', language,
                                 'Multiple doshas detected. Regular spiritual practices and remedies are recommended.')
        else:
            return get_translation('significant_dosha_impact', language,
                                 'Several doshas present. Comprehensive remedial measures and spiritual guidance advised.')
    
    def _get_general_remedies(self, active_doshas, language):
        """Get general remedies for all doshas"""
        if not active_doshas:
            return []
        
        general_remedies = [
            get_translation('general_remedy_1', language,
                          'Regular meditation and spiritual practices'),
            get_translation('general_remedy_2', language,
                          'Charity and helping those in need'),
            get_translation('general_remedy_3', language,
                          'Chanting of Maha Mrityunjaya Mantra'),
            get_translation('general_remedy_4', language,
                          'Visiting temples and holy places'),
            get_translation('general_remedy_5', language,
                          'Maintaining positive thoughts and actions'),
            get_translation('general_remedy_6', language,
                          'Respecting parents and elders'),
            get_translation('general_remedy_7', language,
                          'Following dharmic principles in daily life')
        ]
        
        return general_remedies