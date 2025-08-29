"""
Translation utilities for multi-language support
"""

# Translation dictionary
TRANSLATIONS = {
    'english': {
        # General
        'no_major_doshas': 'No major doshas detected. Your birth chart shows favorable planetary positions.',
        'mild_dosha_impact': 'One dosha detected. With proper remedies, its effects can be minimized.',
        'moderate_dosha_impact': 'Multiple doshas detected. Regular spiritual practices and remedies are recommended.',
        'significant_dosha_impact': 'Several doshas present. Comprehensive remedial measures and spiritual guidance advised.',
        
        # Mangal Dosh
        'mangal_dosh_desc': 'Mars positioned in certain houses causing marital and temperament issues',
        'mangal_dosh_effect_1': 'Delays or obstacles in marriage',
        'mangal_dosh_effect_2': 'Conflicts in marital relationships',
        'mangal_dosh_effect_3': 'Aggressive or impulsive behavior',
        'mangal_dosh_remedy_1': 'Recite Hanuman Chalisa daily',
        'mangal_dosh_remedy_2': 'Fast on Tuesdays',
        'mangal_dosh_remedy_3': 'Donate red lentils and jaggery',
        'mangal_dosh_remedy_4': 'Wear red coral gemstone after consultation',
        'mangal_dosh_remedy_5': 'Visit Hanuman temple regularly',
        
        # Kaal Sarp Dosh
        'kaal_sarp_desc': 'All planets positioned between Rahu and Ketu causing life obstacles',
        'kaal_sarp_effect_1': 'Obstacles and delays in important life events',
        'kaal_sarp_effect_2': 'Mental anxiety and restlessness',
        'kaal_sarp_effect_3': 'Career and financial instability',
        'kaal_sarp_remedy_1': 'Perform Kaal Sarp Dosh Puja at Trimbakeshwar',
        'kaal_sarp_remedy_2': 'Recite Maha Mrityunjaya Mantra daily',
        'kaal_sarp_remedy_3': 'Donate silver snake to temple',
        'kaal_sarp_remedy_4': 'Feed milk to snakes on Nag Panchami',
        'kaal_sarp_remedy_5': 'Wear Gomed (Hessonite) gemstone',
        
        # General Remedies
        'general_remedy_1': 'Regular meditation and spiritual practices',
        'general_remedy_2': 'Charity and helping those in need',
        'general_remedy_3': 'Chanting of Maha Mrityunjaya Mantra',
        'general_remedy_4': 'Visiting temples and holy places',
        'general_remedy_5': 'Maintaining positive thoughts and actions',
        'general_remedy_6': 'Respecting parents and elders',
        'general_remedy_7': 'Following dharmic principles in daily life',
        
        # Horoscope
        'weekly_overview': 'This week brings a mix of opportunities and challenges. Stay focused on your goals.',
        'weekly_love': 'Relationships require patience and understanding this week.',
        'weekly_career': 'Professional growth is possible through consistent effort.',
        'weekly_health': 'Maintain a balanced lifestyle for optimal health.',
        'weekly_finance': 'Financial planning and wise investments are recommended.',
        'weekly_advice': 'Trust your intuition and take calculated risks.',
        
        'monthly_theme': 'This month emphasizes personal growth and new beginnings.',
        'monthly_career': 'Career opportunities expand through networking and skill development.',
        'monthly_relationships': 'Relationships deepen through honest communication and mutual support.',
        'monthly_health': 'Focus on preventive health measures and stress management.',
        'monthly_finance': 'Financial stability improves through careful planning and smart investments.',
        'monthly_spiritual': 'Spiritual practices bring inner peace and clarity.',
        'monthly_challenges': 'Overcome challenges through patience and perseverance.',
        'monthly_opportunities': 'New opportunities arise in unexpected areas of life.',
        
        'yearly_overview': 'This year brings significant transformation and growth opportunities.',
        'major_transits': 'Major planetary transits influence career and relationships.',
        'yearly_career': 'Career reaches new heights through dedication and strategic planning.',
        'yearly_relationships': 'Relationships undergo positive transformation and deeper bonding.',
        'yearly_health': 'Health improves through lifestyle changes and holistic approaches.',
        'yearly_finance': 'Financial growth accelerates through wise investments and new income sources.',
        'yearly_remedies': 'Regular meditation and charitable activities enhance positive planetary influences.',
        
        # Compatibility
        'compatibility_excellent': 'Excellent compatibility! This is a very promising match.',
        'compatibility_good': 'Good compatibility. This relationship has strong potential.',
        'compatibility_average': 'Average compatibility. Some challenges may arise but can be overcome.',
        'compatibility_challenging': 'Challenging compatibility. Extra effort will be needed for harmony.'
    },
    
    'hindi': {
        # General
        'no_major_doshas': 'कोई प्रमुख दोष नहीं मिला। आपकी जन्म कुंडली में ग्रहों की स्थिति अनुकूल है।',
        'mild_dosha_impact': 'एक दोष का पता चला है। उचित उपायों से इसके प्रभाव को कम किया जा सकता है।',
        'moderate_dosha_impact': 'कई दोष मिले हैं। नियमित आध्यात्मिक अभ्यास और उपाय की सलाह दी जाती है।',
        'significant_dosha_impact': 'कई दोष मौजूद हैं। व्यापक उपचारात्मक उपाय और आध्यात्मिक मार्गदर्शन की सलाह दी जाती है।',
        
        # Mangal Dosh
        'mangal_dosh_desc': 'मंगल का कुछ घरों में स्थित होना जो वैवाहिक और स्वभाव संबंधी समस्याएं पैदा करता है',
        'mangal_dosh_effect_1': 'विवाह में देरी या बाधाएं',
        'mangal_dosh_effect_2': 'वैवाहिक संबंधों में संघर्ष',
        'mangal_dosh_effect_3': 'आक्रामक या आवेशपूर्ण व्यवहार',
        'mangal_dosh_remedy_1': 'प्रतिदिन हनुमान चालीसा का पाठ करें',
        'mangal_dosh_remedy_2': 'मंगलवार को व्रत रखें',
        'mangal_dosh_remedy_3': 'लाल मसूर और गुड़ का दान करें',
        'mangal_dosh_remedy_4': 'सलाह के बाद मूंगा रत्न धारण करें',
        'mangal_dosh_remedy_5': 'नियमित रूप से हनुमान मंदिर जाएं',
        
        # Kaal Sarp Dosh
        'kaal_sarp_desc': 'सभी ग्रहों का राहु और केतु के बीच स्थित होना जो जीवन में बाधाएं पैदा करता है',
        'kaal_sarp_effect_1': 'जीवन की महत्वपूर्ण घटनाओं में बाधाएं और देरी',
        'kaal_sarp_effect_2': 'मानसिक चिंता और बेचैनी',
        'kaal_sarp_effect_3': 'करियर और वित्तीय अस्थिरता',
        'kaal_sarp_remedy_1': 'त्र्यंबकेश्वर में कालसर्प दोष पूजा कराएं',
        'kaal_sarp_remedy_2': 'प्रतिदिन महामृत्युंजय मंत्र का जाप करें',
        'kaal_sarp_remedy_3': 'मंदिर में चांदी का सांप दान करें',
        'kaal_sarp_remedy_4': 'नाग पंचमी पर सांपों को दूध पिलाएं',
        'kaal_sarp_remedy_5': 'गोमेद रत्न धारण करें',
        
        # General Remedies
        'general_remedy_1': 'नियमित ध्यान और आध्यात्मिक अभ्यास',
        'general_remedy_2': 'दान और जरूरतमंदों की सहायता',
        'general_remedy_3': 'महामृत्युंजय मंत्र का जाप',
        'general_remedy_4': 'मंदिरों और पवित्र स्थानों का दर्शन',
        'general_remedy_5': 'सकारात्मक विचार और कर्म बनाए रखना',
        'general_remedy_6': 'माता-पिता और बुजुर्गों का सम्मान',
        'general_remedy_7': 'दैनिक जीवन में धर्म के सिद्धांतों का पालन',
        
        # Compatibility
        'compatibility_excellent': 'उत्कृष्ट संगति! यह एक बहुत ही आशाजनक मेल है।',
        'compatibility_good': 'अच्छी संगति। इस रिश्ते में मजबूत संभावनाएं हैं।',
        'compatibility_average': 'औसत संगति। कुछ चुनौतियां आ सकती हैं लेकिन उन्हें दूर किया जा सकता है।',
        'compatibility_challenging': 'चुनौतीपूर्ण संगति। सामंजस्य के लिए अतिरिक्त प्रयास की आवश्यकता होगी।'
    }
}

def get_translation(key, language='english', default=None):
    """Get translation for a key in specified language"""
    if language not in TRANSLATIONS:
        language = 'english'
    
    return TRANSLATIONS[language].get(key, default or key)

def add_translation(key, language, value):
    """Add a new translation"""
    if language not in TRANSLATIONS:
        TRANSLATIONS[language] = {}
    
    TRANSLATIONS[language][key] = value

def get_supported_languages():
    """Get list of supported languages"""
    return list(TRANSLATIONS.keys())