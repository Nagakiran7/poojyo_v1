"""
Horoscope Service - Handles daily, weekly, monthly, and yearly predictions
"""

import swisseph as swe
from datetime import datetime, timedelta
import logging
from utils.astro_calculations import AstroCalculations
from utils.translations import get_translation

logger = logging.getLogger(__name__)

class HoroscopeService:
    def __init__(self, cache_service=None):
        self.cache_service = cache_service
        self.astro_calc = AstroCalculations()
    
    def get_horoscope(self, birth_details, prediction_type='daily', language='english'):
        """Get horoscope predictions"""
        try:
            # Calculate current planetary positions
            current_positions = self._get_current_planetary_positions()
            
            # Get birth chart basics
            birth_rashi = self._get_birth_rashi(birth_details)
            
            # Generate predictions based on type
            if prediction_type == 'daily':
                predictions = self._generate_daily_predictions(birth_rashi, current_positions, language)
            elif prediction_type == 'weekly':
                predictions = self._generate_weekly_predictions(birth_rashi, current_positions, language)
            elif prediction_type == 'monthly':
                predictions = self._generate_monthly_predictions(birth_rashi, current_positions, language)
            elif prediction_type == 'yearly':
                predictions = self._generate_yearly_predictions(birth_rashi, current_positions, language)
            else:
                raise ValueError(f"Invalid prediction type: {prediction_type}")
            
            return {
                'prediction_type': prediction_type,
                'birth_rashi': birth_rashi,
                'predictions': predictions,
                'generated_at': datetime.utcnow().isoformat(),
                'valid_until': self._get_validity_date(prediction_type).isoformat(),
                'language': language
            }
            
        except Exception as e:
            logger.error(f"Error generating horoscope: {str(e)}")
            raise
    
    def _get_current_planetary_positions(self):
        """Get current planetary positions"""
        try:
            now = datetime.utcnow()
            julian_day = swe.julday(now.year, now.month, now.day, now.hour + now.minute/60.0)
            
            planets = {}
            planet_ids = {
                'Sun': swe.SUN,
                'Moon': swe.MOON,
                'Mercury': swe.MERCURY,
                'Venus': swe.VENUS,
                'Mars': swe.MARS,
                'Jupiter': swe.JUPITER,
                'Saturn': swe.SATURN,
                'Rahu': swe.MEAN_NODE
            }
            
            for planet_name, planet_id in planet_ids.items():
                result = swe.calc_ut(julian_day, planet_id)
                planets[planet_name] = {
                    'longitude': result[0][0],
                    'rashi': int(result[0][0] // 30) + 1
                }
            
            return planets
            
        except Exception as e:
            logger.error(f"Error getting current planetary positions: {str(e)}")
            return {}
    
    def _get_birth_rashi(self, birth_details):
        """Get birth rashi from birth details"""
        try:
            # This is a simplified version - in reality, you'd calculate the full birth chart
            # For now, we'll use a placeholder
            return {
                'name': 'Taurus',  # Placeholder
                'number': 2,
                'lord': 'Venus'
            }
        except Exception as e:
            logger.error(f"Error getting birth rashi: {str(e)}")
            return {'name': 'Unknown', 'number': 1, 'lord': 'Unknown'}
    
    def _generate_daily_predictions(self, birth_rashi, current_positions, language):
        """Generate daily predictions"""
        predictions = {
            'general': self._get_daily_general_prediction(birth_rashi, current_positions, language),
            'love': self._get_daily_love_prediction(birth_rashi, current_positions, language),
            'career': self._get_daily_career_prediction(birth_rashi, current_positions, language),
            'health': self._get_daily_health_prediction(birth_rashi, current_positions, language),
            'finance': self._get_daily_finance_prediction(birth_rashi, current_positions, language),
            'lucky_number': self._get_lucky_number(birth_rashi, current_positions),
            'lucky_color': self._get_lucky_color(birth_rashi, current_positions),
            'favorable_time': self._get_favorable_time(birth_rashi, current_positions)
        }
        
        return predictions
    
    def _generate_weekly_predictions(self, birth_rashi, current_positions, language):
        """Generate weekly predictions"""
        predictions = {
            'overview': self._get_weekly_overview(birth_rashi, current_positions, language),
            'love_relationships': self._get_weekly_love_prediction(birth_rashi, current_positions, language),
            'career_business': self._get_weekly_career_prediction(birth_rashi, current_positions, language),
            'health_wellness': self._get_weekly_health_prediction(birth_rashi, current_positions, language),
            'finance_money': self._get_weekly_finance_prediction(birth_rashi, current_positions, language),
            'key_dates': self._get_weekly_key_dates(birth_rashi, current_positions),
            'advice': self._get_weekly_advice(birth_rashi, current_positions, language)
        }
        
        return predictions
    
    def _generate_monthly_predictions(self, birth_rashi, current_positions, language):
        """Generate monthly predictions"""
        predictions = {
            'monthly_theme': self._get_monthly_theme(birth_rashi, current_positions, language),
            'career_growth': self._get_monthly_career_prediction(birth_rashi, current_positions, language),
            'relationships': self._get_monthly_relationship_prediction(birth_rashi, current_positions, language),
            'health_fitness': self._get_monthly_health_prediction(birth_rashi, current_positions, language),
            'financial_outlook': self._get_monthly_finance_prediction(birth_rashi, current_positions, language),
            'spiritual_growth': self._get_monthly_spiritual_prediction(birth_rashi, current_positions, language),
            'challenges': self._get_monthly_challenges(birth_rashi, current_positions, language),
            'opportunities': self._get_monthly_opportunities(birth_rashi, current_positions, language)
        }
        
        return predictions
    
    def _generate_yearly_predictions(self, birth_rashi, current_positions, language):
        """Generate yearly predictions"""
        predictions = {
            'year_overview': self._get_yearly_overview(birth_rashi, current_positions, language),
            'major_transits': self._get_major_transits(birth_rashi, current_positions, language),
            'career_prospects': self._get_yearly_career_prediction(birth_rashi, current_positions, language),
            'relationship_forecast': self._get_yearly_relationship_prediction(birth_rashi, current_positions, language),
            'health_trends': self._get_yearly_health_prediction(birth_rashi, current_positions, language),
            'financial_forecast': self._get_yearly_finance_prediction(birth_rashi, current_positions, language),
            'important_months': self._get_important_months(birth_rashi, current_positions),
            'remedies': self._get_yearly_remedies(birth_rashi, current_positions, language)
        }
        
        return predictions
    
    # Daily prediction methods
    def _get_daily_general_prediction(self, birth_rashi, current_positions, language):
        """Get daily general prediction"""
        # Analyze current Moon position relative to birth rashi
        moon_rashi = current_positions.get('Moon', {}).get('rashi', 1)
        birth_rashi_num = birth_rashi.get('number', 1)
        
        position_diff = (moon_rashi - birth_rashi_num) % 12
        
        predictions = {
            0: "Today brings emotional clarity and inner peace. Trust your intuition.",
            1: "A day of new opportunities and fresh perspectives. Stay open to change.",
            2: "Focus on communication and learning. Good day for important conversations.",
            3: "Family and home matters take priority. Nurture your relationships.",
            4: "Creative energy is high. Express yourself and pursue artistic endeavors.",
            5: "Health and routine need attention. Take care of your physical well-being.",
            6: "Partnerships and collaborations are favored. Work with others for success.",
            7: "Transformation and renewal are themes today. Embrace positive changes.",
            8: "Expansion and growth opportunities present themselves. Think big.",
            9: "Career and reputation are highlighted. Professional matters gain importance.",
            10: "Friendships and social connections bring joy. Network and socialize.",
            11: "Spiritual insights and inner reflection are emphasized. Meditate and contemplate."
        }
        
        return get_translation(f'daily_general_{position_diff}', language, 
                             predictions.get(position_diff, predictions[0]))
    
    def _get_daily_love_prediction(self, birth_rashi, current_positions, language):
        """Get daily love prediction"""
        venus_rashi = current_positions.get('Venus', {}).get('rashi', 1)
        
        love_predictions = [
            "Romance is in the air. Express your feelings openly.",
            "Communication with your partner flows smoothly today.",
            "A good day to resolve any relationship conflicts.",
            "Single? You might meet someone special today.",
            "Focus on self-love and personal growth in relationships.",
            "Family relationships bring happiness and support.",
            "Creative expressions of love are favored today.",
            "Deep emotional connections are possible.",
            "Adventure and fun with your partner are highlighted.",
            "Commitment and stability in relationships are emphasized.",
            "Friendship forms the foundation of romantic connections.",
            "Spiritual bonding with your loved one is possible."
        ]
        
        index = (venus_rashi - 1) % len(love_predictions)
        return get_translation(f'daily_love_{index}', language, love_predictions[index])
    
    def _get_daily_career_prediction(self, birth_rashi, current_positions, language):
        """Get daily career prediction"""
        sun_rashi = current_positions.get('Sun', {}).get('rashi', 1)
        
        career_predictions = [
            "Leadership opportunities present themselves today.",
            "Financial gains through hard work are possible.",
            "Communication skills help advance your career.",
            "Team collaboration leads to success.",
            "Creative projects gain recognition.",
            "Attention to detail brings professional rewards.",
            "Partnerships and negotiations are favored.",
            "Research and investigation yield positive results.",
            "Teaching or sharing knowledge benefits your career.",
            "Authority and responsibility increase.",
            "Networking opens new professional doors.",
            "Intuitive decisions guide career progress."
        ]
        
        index = (sun_rashi - 1) % len(career_predictions)
        return get_translation(f'daily_career_{index}', language, career_predictions[index])
    
    def _get_daily_health_prediction(self, birth_rashi, current_positions, language):
        """Get daily health prediction"""
        mars_rashi = current_positions.get('Mars', {}).get('rashi', 1)
        
        health_predictions = [
            "High energy levels support physical activities.",
            "Focus on nutrition and healthy eating habits.",
            "Mental clarity and sharp thinking are highlighted.",
            "Emotional well-being needs attention and care.",
            "Heart health and circulation are emphasized.",
            "Digestive system functions optimally today.",
            "Balance and harmony in lifestyle are important.",
            "Detoxification and cleansing are beneficial.",
            "Outdoor activities and exercise are favored.",
            "Bone health and structural support need focus.",
            "Nervous system and stress management are key.",
            "Spiritual practices enhance overall well-being."
        ]
        
        index = (mars_rashi - 1) % len(health_predictions)
        return get_translation(f'daily_health_{index}', language, health_predictions[index])
    
    def _get_daily_finance_prediction(self, birth_rashi, current_positions, language):
        """Get daily finance prediction"""
        jupiter_rashi = current_positions.get('Jupiter', {}).get('rashi', 1)
        
        finance_predictions = [
            "Investment opportunities look promising today.",
            "Steady income and financial stability are indicated.",
            "Communication leads to profitable ventures.",
            "Property and real estate matters are favored.",
            "Creative pursuits may generate income.",
            "Careful budgeting and planning are advised.",
            "Business partnerships show financial potential.",
            "Hidden resources or unexpected gains are possible.",
            "Educational investments pay off in the long run.",
            "Career advancement leads to better financial prospects.",
            "Group investments or collective financial ventures are favored.",
            "Spiritual or charitable giving brings unexpected returns."
        ]
        
        index = (jupiter_rashi - 1) % len(finance_predictions)
        return get_translation(f'daily_finance_{index}', language, finance_predictions[index])
    
    def _get_lucky_number(self, birth_rashi, current_positions):
        """Get lucky number for the day"""
        moon_rashi = current_positions.get('Moon', {}).get('rashi', 1)
        birth_rashi_num = birth_rashi.get('number', 1)
        
        # Simple calculation for lucky number
        lucky_num = ((moon_rashi + birth_rashi_num) % 9) + 1
        return lucky_num
    
    def _get_lucky_color(self, birth_rashi, current_positions):
        """Get lucky color for the day"""
        colors = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet', 'White', 'Black']
        sun_rashi = current_positions.get('Sun', {}).get('rashi', 1)
        
        index = (sun_rashi - 1) % len(colors)
        return colors[index]
    
    def _get_favorable_time(self, birth_rashi, current_positions):
        """Get favorable time period for the day"""
        times = [
            "6:00 AM - 8:00 AM",
            "8:00 AM - 10:00 AM", 
            "10:00 AM - 12:00 PM",
            "12:00 PM - 2:00 PM",
            "2:00 PM - 4:00 PM",
            "4:00 PM - 6:00 PM",
            "6:00 PM - 8:00 PM",
            "8:00 PM - 10:00 PM"
        ]
        
        venus_rashi = current_positions.get('Venus', {}).get('rashi', 1)
        index = (venus_rashi - 1) % len(times)
        return times[index]
    
    # Weekly prediction methods (simplified implementations)
    def _get_weekly_overview(self, birth_rashi, current_positions, language):
        return get_translation('weekly_overview', language, 
                             "This week brings a mix of opportunities and challenges. Stay focused on your goals.")
    
    def _get_weekly_love_prediction(self, birth_rashi, current_positions, language):
        return get_translation('weekly_love', language,
                             "Relationships require patience and understanding this week.")
    
    def _get_weekly_career_prediction(self, birth_rashi, current_positions, language):
        return get_translation('weekly_career', language,
                             "Professional growth is possible through consistent effort.")
    
    def _get_weekly_health_prediction(self, birth_rashi, current_positions, language):
        return get_translation('weekly_health', language,
                             "Maintain a balanced lifestyle for optimal health.")
    
    def _get_weekly_finance_prediction(self, birth_rashi, current_positions, language):
        return get_translation('weekly_finance', language,
                             "Financial planning and wise investments are recommended.")
    
    def _get_weekly_key_dates(self, birth_rashi, current_positions):
        """Get key dates for the week"""
        today = datetime.now()
        return [
            (today + timedelta(days=2)).strftime('%Y-%m-%d'),
            (today + timedelta(days=5)).strftime('%Y-%m-%d')
        ]
    
    def _get_weekly_advice(self, birth_rashi, current_positions, language):
        return get_translation('weekly_advice', language,
                             "Trust your intuition and take calculated risks.")
    
    # Monthly prediction methods (simplified)
    def _get_monthly_theme(self, birth_rashi, current_positions, language):
        return get_translation('monthly_theme', language,
                             "This month emphasizes personal growth and new beginnings.")
    
    def _get_monthly_career_prediction(self, birth_rashi, current_positions, language):
        return get_translation('monthly_career', language,
                             "Career opportunities expand through networking and skill development.")
    
    def _get_monthly_relationship_prediction(self, birth_rashi, current_positions, language):
        return get_translation('monthly_relationships', language,
                             "Relationships deepen through honest communication and mutual support.")
    
    def _get_monthly_health_prediction(self, birth_rashi, current_positions, language):
        return get_translation('monthly_health', language,
                             "Focus on preventive health measures and stress management.")
    
    def _get_monthly_finance_prediction(self, birth_rashi, current_positions, language):
        return get_translation('monthly_finance', language,
                             "Financial stability improves through careful planning and smart investments.")
    
    def _get_monthly_spiritual_prediction(self, birth_rashi, current_positions, language):
        return get_translation('monthly_spiritual', language,
                             "Spiritual practices bring inner peace and clarity.")
    
    def _get_monthly_challenges(self, birth_rashi, current_positions, language):
        return get_translation('monthly_challenges', language,
                             "Overcome challenges through patience and perseverance.")
    
    def _get_monthly_opportunities(self, birth_rashi, current_positions, language):
        return get_translation('monthly_opportunities', language,
                             "New opportunities arise in unexpected areas of life.")
    
    # Yearly prediction methods (simplified)
    def _get_yearly_overview(self, birth_rashi, current_positions, language):
        return get_translation('yearly_overview', language,
                             "This year brings significant transformation and growth opportunities.")
    
    def _get_major_transits(self, birth_rashi, current_positions, language):
        return get_translation('major_transits', language,
                             "Major planetary transits influence career and relationships.")
    
    def _get_yearly_career_prediction(self, birth_rashi, current_positions, language):
        return get_translation('yearly_career', language,
                             "Career reaches new heights through dedication and strategic planning.")
    
    def _get_yearly_relationship_prediction(self, birth_rashi, current_positions, language):
        return get_translation('yearly_relationships', language,
                             "Relationships undergo positive transformation and deeper bonding.")
    
    def _get_yearly_health_prediction(self, birth_rashi, current_positions, language):
        return get_translation('yearly_health', language,
                             "Health improves through lifestyle changes and holistic approaches.")
    
    def _get_yearly_finance_prediction(self, birth_rashi, current_positions, language):
        return get_translation('yearly_finance', language,
                             "Financial growth accelerates through wise investments and new income sources.")
    
    def _get_important_months(self, birth_rashi, current_positions):
        """Get important months for the year"""
        return ['March', 'June', 'September', 'December']
    
    def _get_yearly_remedies(self, birth_rashi, current_positions, language):
        return get_translation('yearly_remedies', language,
                             "Regular meditation and charitable activities enhance positive planetary influences.")
    
    def _get_validity_date(self, prediction_type):
        """Get validity date based on prediction type"""
        now = datetime.utcnow()
        
        if prediction_type == 'daily':
            return now + timedelta(days=1)
        elif prediction_type == 'weekly':
            return now + timedelta(weeks=1)
        elif prediction_type == 'monthly':
            return now + timedelta(days=30)
        elif prediction_type == 'yearly':
            return now + timedelta(days=365)
        
        return now + timedelta(days=1)